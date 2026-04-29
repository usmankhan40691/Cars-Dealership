from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import Booking
from .serializers import BookingSerializer


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def list_bookings(request):
    if request.user.is_staff:
        bookings = Booking.objects.all().select_related('user', 'car')
    else:
        bookings = Booking.objects.filter(user=request.user).select_related('car')
    serializer = BookingSerializer(bookings, many=True, context={'request': request})
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_booking(request):
    serializer = BookingSerializer(data=request.data, context={'request': request})
    if serializer.is_valid():
        serializer.save(user=request.user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_booking(request, booking_id):
    if request.user.is_staff:
        booking = get_object_or_404(Booking, id=booking_id)
    else:
        booking = get_object_or_404(Booking, id=booking_id, user=request.user)
    return Response(BookingSerializer(booking, context={'request': request}).data)


@api_view(['PATCH'])
@permission_classes([IsAdminUser])
def update_booking_status(request, booking_id):
    booking = get_object_or_404(Booking, id=booking_id)
    new_status = request.data.get('status')
    valid_statuses = [s[0] for s in Booking.STATUS_CHOICES]
    if new_status not in valid_statuses:
        return Response({'error': 'Invalid status.'}, status=status.HTTP_400_BAD_REQUEST)
    booking.status = new_status
    booking.save()
    return Response(BookingSerializer(booking, context={'request': request}).data)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def cancel_booking(request, booking_id):
    booking = get_object_or_404(Booking, id=booking_id, user=request.user)
    if booking.status not in ['pending', 'confirmed']:
        return Response({'error': 'Cannot cancel this booking.'}, status=status.HTTP_400_BAD_REQUEST)
    booking.status = 'cancelled'
    booking.save()
    return Response({'message': 'Booking cancelled.'})
