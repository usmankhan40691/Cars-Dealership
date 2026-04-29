import type { ApiCar } from '../context/DealershipContext';

// ── SUV images ────────────────────────────────────────────────────────────────
import suv1 from '../assets/suv1.jpg';
import suv2 from '../assets/suv2.jpg';
import suv3 from '../assets/suv3.jpg';
import suv4 from '../assets/4suv.jpg';
import suv5 from '../assets/5suv.jpg';
import suv6 from '../assets/6suv.jpg';
import suv7 from '../assets/7suv.jpg';
import suv8 from '../assets/8suv.jpg';
import suv9 from '../assets/9suv.jpg';
import suv10 from '../assets/10suv.jpg';

// ── Sedan images ──────────────────────────────────────────────────────────────
import sedan1 from '../assets/1sedan.jpg';
import sedan2 from '../assets/2sedan.jpg';
import sedan3 from '../assets/3sedan.jpg';
import sedan4 from '../assets/4sedan.jpg';
import sedan5 from '../assets/5sedan.jpg';
import sedan6 from '../assets/6sedan.jpg';
import sedan7 from '../assets/7sedan.jpg';
import sedan8 from '../assets/8sedan.jpg';
import sedan9 from '../assets/9sedan.jpg';
import sedan10 from '../assets/10sedan.jpg';

// ── Hatchback images ──────────────────────────────────────────────────────────
import hatch1 from '../assets/1hatchback.jpg';
import hatch2 from '../assets/2hatchback.jpg';
import hatch3 from '../assets/3hatchback.jpg';
import hatch4 from '../assets/4hatchback.jpg';
import hatch5 from '../assets/5hatchback.jpg';
import hatch6 from '../assets/6hatchback.jpg';
import hatch7 from '../assets/7hatchback.jpg';
import hatch8 from '../assets/8hatchback.jpg';
import hatch9 from '../assets/9hatchback.jpg';
import hatch10 from '../assets/10hatchback.jpg';

// ── Electric images ───────────────────────────────────────────────────────────
import elec1 from '../assets/1electric.jpg';
import elec2 from '../assets/2electric.jpg';
import elec3 from '../assets/3electric.jpg';
import elec4 from '../assets/4electric.jpg';
import elec5 from '../assets/5electric.jpg';
import elec6 from '../assets/6electric.jpg';
import elec7 from '../assets/7electric.jpg';
import elec8 from '../assets/8electric.jpg';
import elec9 from '../assets/9electric.jpg';
import elec10 from '../assets/10electric.jpg';

// ── Raw car data ──────────────────────────────────────────────────────────────
const RAW_CARS: Array<{
  id: number; name: string; brand: string; category_name: string;
  price: number; fuel_type: string; transmission: string;
  mileage: string; engine: string; seats: number;
  is_featured: boolean; primary_image: string;
}> = [
  // SUVs
  { id:1,  name:'Apex Summit',     brand:'TerraDrive', category_name:'SUV', price:42000, fuel_type:'petrol',   transmission:'automatic',    mileage:'14 km/l',      engine:'2.0L Turbo',    seats:7, is_featured:true,  primary_image: suv1  },
  { id:2,  name:'Terra Voyager',   brand:'Nova Motors', category_name:'SUV', price:43800, fuel_type:'petrol',   transmission:'automatic',    mileage:'14 km/l',      engine:'2.0L Turbo',    seats:7, is_featured:false, primary_image: suv2  },
  { id:3,  name:'Nova Ridge',      brand:'TerraDrive', category_name:'SUV', price:45600, fuel_type:'petrol',   transmission:'automatic',    mileage:'14 km/l',      engine:'2.0L Turbo',    seats:7, is_featured:false, primary_image: suv3  },
  { id:4,  name:'Orion Trail',     brand:'Nova Motors', category_name:'SUV', price:47400, fuel_type:'petrol',   transmission:'automatic',    mileage:'14 km/l',      engine:'2.0L Turbo',    seats:7, is_featured:false, primary_image: suv4  },
  { id:5,  name:'Atlas Pursuit',   brand:'TerraDrive', category_name:'SUV', price:49200, fuel_type:'petrol',   transmission:'automatic',    mileage:'14 km/l',      engine:'2.0L Turbo',    seats:7, is_featured:true,  primary_image: suv5  },
  { id:6,  name:'Stratus Prime',   brand:'Nova Motors', category_name:'SUV', price:51000, fuel_type:'petrol',   transmission:'automatic',    mileage:'14 km/l',      engine:'2.0L Turbo',    seats:7, is_featured:false, primary_image: suv6  },
  { id:7,  name:'Cobalt Overland', brand:'TerraDrive', category_name:'SUV', price:52800, fuel_type:'petrol',   transmission:'automatic',    mileage:'14 km/l',      engine:'2.0L Turbo',    seats:7, is_featured:false, primary_image: suv7  },
  { id:8,  name:'Pinnacle X',      brand:'Nova Motors', category_name:'SUV', price:54600, fuel_type:'petrol',   transmission:'automatic',    mileage:'14 km/l',      engine:'2.0L Turbo',    seats:7, is_featured:false, primary_image: suv8  },
  { id:9,  name:'Granite Ridge',   brand:'TerraDrive', category_name:'SUV', price:56400, fuel_type:'petrol',   transmission:'automatic',    mileage:'14 km/l',      engine:'2.0L Turbo',    seats:7, is_featured:true,  primary_image: suv9  },
  { id:10, name:'Sentinel LX',     brand:'Nova Motors', category_name:'SUV', price:58200, fuel_type:'petrol',   transmission:'automatic',    mileage:'14 km/l',      engine:'2.0L Turbo',    seats:7, is_featured:false, primary_image: suv10 },
  // Sedans
  { id:11, name:'Regalia Sovereign',brand:'Luxora',    category_name:'Sedan', price:31000, fuel_type:'hybrid',  transmission:'automatic',    mileage:'19 km/l',      engine:'1.8L Turbo',    seats:5, is_featured:true,  primary_image: sedan1  },
  { id:12, name:'Luxora Meridian',  brand:'Regalia',   category_name:'Sedan', price:32400, fuel_type:'hybrid',  transmission:'automatic',    mileage:'19 km/l',      engine:'1.8L Turbo',    seats:5, is_featured:false, primary_image: sedan2  },
  { id:13, name:'Imperial Glide',   brand:'Luxora',    category_name:'Sedan', price:33800, fuel_type:'hybrid',  transmission:'automatic',    mileage:'19 km/l',      engine:'1.8L Turbo',    seats:5, is_featured:false, primary_image: sedan3  },
  { id:14, name:'Velaris Executive',brand:'Regalia',   category_name:'Sedan', price:35200, fuel_type:'hybrid',  transmission:'automatic',    mileage:'19 km/l',      engine:'1.8L Turbo',    seats:5, is_featured:false, primary_image: sedan4  },
  { id:15, name:'Monarch Elite',    brand:'Luxora',    category_name:'Sedan', price:36600, fuel_type:'hybrid',  transmission:'automatic',    mileage:'19 km/l',      engine:'1.8L Turbo',    seats:5, is_featured:true,  primary_image: sedan5  },
  { id:16, name:'Aureus Classic',   brand:'Regalia',   category_name:'Sedan', price:38000, fuel_type:'hybrid',  transmission:'automatic',    mileage:'19 km/l',      engine:'1.8L Turbo',    seats:5, is_featured:false, primary_image: sedan6  },
  { id:17, name:'Camber Luxe',      brand:'Luxora',    category_name:'Sedan', price:39400, fuel_type:'hybrid',  transmission:'automatic',    mileage:'19 km/l',      engine:'1.8L Turbo',    seats:5, is_featured:false, primary_image: sedan7  },
  { id:18, name:'Sable Executive',  brand:'Regalia',   category_name:'Sedan', price:40800, fuel_type:'hybrid',  transmission:'automatic',    mileage:'19 km/l',      engine:'1.8L Turbo',    seats:5, is_featured:false, primary_image: sedan8  },
  { id:19, name:'Helios Crest',     brand:'Luxora',    category_name:'Sedan', price:42200, fuel_type:'hybrid',  transmission:'automatic',    mileage:'19 km/l',      engine:'1.8L Turbo',    seats:5, is_featured:true,  primary_image: sedan9  },
  { id:20, name:'Crownline S',      brand:'Regalia',   category_name:'Sedan', price:43600, fuel_type:'hybrid',  transmission:'automatic',    mileage:'19 km/l',      engine:'1.8L Turbo',    seats:5, is_featured:false, primary_image: sedan10 },
  // Hatchbacks
  { id:21, name:'Metro Swift',    brand:'Metroline', category_name:'Hatchback', price:18000, fuel_type:'petrol', transmission:'manual', mileage:'22 km/l', engine:'1.2L i-VTEC', seats:5, is_featured:true,  primary_image: hatch1  },
  { id:22, name:'CitiQ Compact',  brand:'CityDrive', category_name:'Hatchback', price:19000, fuel_type:'petrol', transmission:'manual', mileage:'22 km/l', engine:'1.2L i-VTEC', seats:5, is_featured:false, primary_image: hatch2  },
  { id:23, name:'Urbanite One',   brand:'Metroline', category_name:'Hatchback', price:20000, fuel_type:'petrol', transmission:'manual', mileage:'22 km/l', engine:'1.2L i-VTEC', seats:5, is_featured:false, primary_image: hatch3  },
  { id:24, name:'Breeze Hatch',   brand:'CityDrive', category_name:'Hatchback', price:21000, fuel_type:'petrol', transmission:'manual', mileage:'22 km/l', engine:'1.2L i-VTEC', seats:5, is_featured:false, primary_image: hatch4  },
  { id:25, name:'Nimble GT',      brand:'Metroline', category_name:'Hatchback', price:22000, fuel_type:'petrol', transmission:'manual', mileage:'22 km/l', engine:'1.2L i-VTEC', seats:5, is_featured:true,  primary_image: hatch5  },
  { id:26, name:'PocketRunner',   brand:'CityDrive', category_name:'Hatchback', price:23000, fuel_type:'petrol', transmission:'manual', mileage:'22 km/l', engine:'1.2L i-VTEC', seats:5, is_featured:false, primary_image: hatch6  },
  { id:27, name:'Vela Compact',   brand:'Metroline', category_name:'Hatchback', price:24000, fuel_type:'petrol', transmission:'manual', mileage:'22 km/l', engine:'1.2L i-VTEC', seats:5, is_featured:false, primary_image: hatch7  },
  { id:28, name:'Orbit Hatch',    brand:'CityDrive', category_name:'Hatchback', price:25000, fuel_type:'petrol', transmission:'manual', mileage:'22 km/l', engine:'1.2L i-VTEC', seats:5, is_featured:false, primary_image: hatch8  },
  { id:29, name:'Pulse Mini',     brand:'Metroline', category_name:'Hatchback', price:26000, fuel_type:'petrol', transmission:'manual', mileage:'22 km/l', engine:'1.2L i-VTEC', seats:5, is_featured:true,  primary_image: hatch9  },
  { id:30, name:'Sprinter S',     brand:'CityDrive', category_name:'Hatchback', price:27000, fuel_type:'petrol', transmission:'manual', mileage:'22 km/l', engine:'1.2L i-VTEC', seats:5, is_featured:false, primary_image: hatch10 },
  // Electric
  { id:31, name:'Volt Prime',     brand:'NeoEV',   category_name:'Electric', price:50000, fuel_type:'electric', transmission:'single-speed', mileage:'540 km range', engine:'Dual Motor EV', seats:5, is_featured:true,  primary_image: elec1  },
  { id:32, name:'Electra Nova',   brand:'Electra', category_name:'Electric', price:52200, fuel_type:'electric', transmission:'single-speed', mileage:'540 km range', engine:'Dual Motor EV', seats:5, is_featured:false, primary_image: elec2  },
  { id:33, name:'Neo Glide',      brand:'NeoEV',   category_name:'Electric', price:54400, fuel_type:'electric', transmission:'single-speed', mileage:'540 km range', engine:'Dual Motor EV', seats:5, is_featured:false, primary_image: elec3  },
  { id:34, name:'Aurora EV',      brand:'Electra', category_name:'Electric', price:56600, fuel_type:'electric', transmission:'single-speed', mileage:'540 km range', engine:'Dual Motor EV', seats:5, is_featured:false, primary_image: elec4  },
  { id:35, name:'Zenith Spark',   brand:'NeoEV',   category_name:'Electric', price:58800, fuel_type:'electric', transmission:'single-speed', mileage:'540 km range', engine:'Dual Motor EV', seats:5, is_featured:true,  primary_image: elec5  },
  { id:36, name:'Quantum Drive',  brand:'Electra', category_name:'Electric', price:61000, fuel_type:'electric', transmission:'single-speed', mileage:'540 km range', engine:'Dual Motor EV', seats:5, is_featured:false, primary_image: elec6  },
  { id:37, name:'Pulse EV',       brand:'NeoEV',   category_name:'Electric', price:63200, fuel_type:'electric', transmission:'single-speed', mileage:'540 km range', engine:'Dual Motor EV', seats:5, is_featured:false, primary_image: elec7  },
  { id:38, name:'Eclipse R',      brand:'Electra', category_name:'Electric', price:65400, fuel_type:'electric', transmission:'single-speed', mileage:'540 km range', engine:'Dual Motor EV', seats:5, is_featured:false, primary_image: elec8  },
  { id:39, name:'Arc Vector',     brand:'NeoEV',   category_name:'Electric', price:67600, fuel_type:'electric', transmission:'single-speed', mileage:'540 km range', engine:'Dual Motor EV', seats:5, is_featured:true,  primary_image: elec9  },
  { id:40, name:'Helix EV',       brand:'Electra', category_name:'Electric', price:69800, fuel_type:'electric', transmission:'single-speed', mileage:'540 km range', engine:'Dual Motor EV', seats:5, is_featured:false, primary_image: elec10 },
];

// Build full ApiCar objects
export const localCars: ApiCar[] = RAW_CARS.map((d) => ({
  ...d,
  category: 0,
  description: `Premium ${d.category_name} with modern features and exceptional performance.`,
  year: 2024,
  color: 'Midnight Black',
  condition: 'new',
  is_available: true,
  average_rating: parseFloat((4.2 + (d.id % 7) * 0.1).toFixed(1)),
  review_count: 20 + (d.id * 7) % 130,
  created_at: new Date(2024, d.id % 12, d.id).toISOString(),
}));

export const localFeatured: ApiCar[] = localCars.filter((c) => c.is_featured);
