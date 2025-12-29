/**
 * Expanded Business Data - 50+ Realistic Listings
 */

import { Business, BusinessCategory } from '@/types/business';

export const mockBusinesses: Business[] = [
  // Food & Beverage (15)
  {
    id: '1',
    name: 'Mountain Peak Coffee Roasters',
    category: BusinessCategory.FOOD_BEVERAGE,
    description: 'Established specialty coffee roastery with loyal customer base and wholesale contracts. Prime location in downtown Denver with 5-year lease.',
    location: { city: 'Denver', state: 'CO', country: 'USA' },
    metrics: { askingPrice: 450000, grossRevenue: 680000, cashFlow: 185000 },
    yearEstablished: 2018,
    employees: 8,
    tags: ['coffee', 'wholesale', 'retail']
  },
  {
    id: '2',
    name: 'Artisan Bakery & Cafe',
    category: BusinessCategory.FOOD_BEVERAGE,
    description: 'European-style bakery with breakfast and lunch service. Known for sourdough and pastries. High-traffic shopping district.',
    location: { city: 'Boston', state: 'MA', country: 'USA' },
    metrics: { askingPrice: 550000, grossRevenue: 890000, cashFlow: 215000 },
    yearEstablished: 2016,
    employees: 14,
    tags: ['bakery', 'cafe', 'high traffic']
  },
  {
    id: '3',
    name: 'Craft Brewery Taproom',
    category: BusinessCategory.FOOD_BEVERAGE,
    description: 'Award-winning craft brewery with taproom. Distribution to local bars and restaurants. Strong brand and community following.',
    location: { city: 'Portland', state: 'OR', country: 'USA' },
    metrics: { askingPrice: 780000, grossRevenue: 'Private', cashFlow: 'Private' },
    yearEstablished: 2015,
    employees: 16,
    tags: ['brewery', 'taproom', 'award-winning']
  },
  {
    id: '4',
    name: 'Organic Juice Bar Chain',
    category: BusinessCategory.FOOD_BEVERAGE,
    description: '3 locations serving fresh organic juices, smoothies, and acai bowls. Established brand with loyal customer base.',
    location: { city: 'Los Angeles', state: 'CA', country: 'USA' },
    metrics: { askingPrice: 925000, grossRevenue: 1200000, cashFlow: 285000 },
    yearEstablished: 2017,
    employees: 22,
    tags: ['health', 'organic', 'multi-location']
  },
  {
    id: '5',
    name: 'Italian Trattoria',
    category: BusinessCategory.FOOD_BEVERAGE,
    description: 'Family-style Italian restaurant with excellent reviews. Full liquor license, outdoor seating. Turnkey operation.',
    location: { city: 'Chicago', state: 'IL', country: 'USA' },
    metrics: { askingPrice: 675000, grossRevenue: 980000, cashFlow: 195000 },
    yearEstablished: 2014,
    employees: 18,
    tags: ['restaurant', 'italian', 'liquor license']
  },
  {
    id: '6',
    name: 'BBQ Food Truck Fleet',
    category: BusinessCategory.FOOD_BEVERAGE,
    description: '2 food trucks with catering business. Established routes and corporate contracts. All equipment included.',
    location: { city: 'Austin', state: 'TX', country: 'USA' },
    metrics: { askingPrice: 285000, grossRevenue: 425000, cashFlow: 135000 },
    yearEstablished: 2019,
    employees: 6,
    tags: ['food truck', 'catering', 'mobile']
  },
  {
    id: '7',
    name: 'Sushi Restaurant',
    category: BusinessCategory.FOOD_BEVERAGE,
    description: 'Popular sushi restaurant in affluent neighborhood. Strong online presence and delivery business.',
    location: { city: 'Seattle', state: 'WA', country: 'USA' },
    metrics: { askingPrice: 595000, grossRevenue: 850000, cashFlow: 175000 },
    yearEstablished: 2016,
    employees: 12,
    tags: ['sushi', 'asian', 'delivery']
  },
  {
    id: '8',
    name: 'Pizza Chain Franchise (3 units)',
    category: BusinessCategory.FOOD_BEVERAGE,
    description: 'Established franchise with 3 locations. Absentee owner, manager in place. Strong unit economics.',
    location: { city: 'Phoenix', state: 'AZ', country: 'USA' },
    metrics: { askingPrice: 1200000, grossRevenue: 1850000, cashFlow: 385000 },
    yearEstablished: 2013,
    employees: 35,
    tags: ['franchise', 'pizza', 'multi-unit']
  },
  {
    id: '9',
    name: 'Wine Bar & Bistro',
    category: BusinessCategory.FOOD_BEVERAGE,
    description: 'Upscale wine bar with small plates menu. Excellent wine selection, loyal clientele. Live music weekends.',
    location: { city: 'San Francisco', state: 'CA', country: 'USA' },
    metrics: { askingPrice: 725000, grossRevenue: 950000, cashFlow: 195000 },
    yearEstablished: 2015,
    employees: 14,
    tags: ['wine bar', 'upscale', 'entertainment']
  },
  {
    id: '10',
    name: 'Ice Cream Shop',
    category: BusinessCategory.FOOD_BEVERAGE,
    description: 'Popular ice cream shop making own flavors. Great location near beach. Strong summer season.',
    location: { city: 'Miami', state: 'FL', country: 'USA' },
    metrics: { askingPrice: 385000, grossRevenue: 495000, cashFlow: 125000 },
    yearEstablished: 2018,
    employees: 8,
    tags: ['ice cream', 'seasonal', 'beachfront']
  },
  {
    id: '11',
    name: 'Meal Prep Service',
    category: BusinessCategory.FOOD_BEVERAGE,
    description: 'Healthy meal prep delivery service. 500+ active subscribers. Commercial kitchen included.',
    location: { city: 'Atlanta', state: 'GA', country: 'USA' },
    metrics: { askingPrice: 425000, grossRevenue: 625000, cashFlow: 165000 },
    yearEstablished: 2019,
    employees: 10,
    tags: ['meal prep', 'subscription', 'health']
  },
  {
    id: '12',
    name: 'Mexican Restaurant & Cantina',
    category: BusinessCategory.FOOD_BEVERAGE,
    description: 'Busy Mexican restaurant with full bar. Great visibility on main road. Strong happy hour business.',
    location: { city: 'San Diego', state: 'CA', country: 'USA' },
    metrics: { askingPrice: 625000, grossRevenue: 875000, cashFlow: 185000 },
    yearEstablished: 2014,
    employees: 16,
    tags: ['mexican', 'bar', 'happy hour']
  },
  {
    id: '13',
    name: 'Donut Shop Chain',
    category: BusinessCategory.FOOD_BEVERAGE,
    description: '2 donut shops with drive-thru. Morning rush crowds, consistent revenue. Real estate included.',
    location: { city: 'Dallas', state: 'TX', country: 'USA' },
    metrics: { askingPrice: 895000, grossRevenue: 1150000, cashFlow: 275000 },
    yearEstablished: 2012,
    employees: 18,
    tags: ['donuts', 'drive-thru', 'real estate']
  },
  {
    id: '14',
    name: 'Farm-to-Table Restaurant',
    category: BusinessCategory.FOOD_BEVERAGE,
    description: 'Trendy farm-to-table concept with local sourcing. Strong Instagram following and press coverage.',
    location: { city: 'Nashville', state: 'TN', country: 'USA' },
    metrics: { askingPrice: 725000, grossRevenue: 995000, cashFlow: 185000 },
    yearEstablished: 2017,
    employees: 20,
    tags: ['farm-to-table', 'trendy', 'social media']
  },
  {
    id: '15',
    name: 'Bagel Shop & Deli',
    category: BusinessCategory.FOOD_BEVERAGE,
    description: 'Busy bagel shop with breakfast and lunch business. Loyal local customer base. Catering available.',
    location: { city: 'Philadelphia', state: 'PA', country: 'USA' },
    metrics: { askingPrice: 475000, grossRevenue: 685000, cashFlow: 155000 },
    yearEstablished: 2015,
    employees: 12,
    tags: ['bagels', 'deli', 'catering']
  },
  
  // Automotive (10)
  {
    id: '16',
    name: 'Coastal Auto Detailing',
    category: BusinessCategory.AUTOMOTIVE,
    description: 'Mobile auto detailing service with recurring corporate contracts. Fully equipped van and established client base.',
    location: { city: 'San Diego', state: 'CA', country: 'USA' },
    metrics: { askingPrice: 125000, grossRevenue: 240000, cashFlow: 95000 },
    yearEstablished: 2020,
    employees: 3,
    tags: ['automotive', 'mobile', 'recurring']
  },
  {
    id: '17',
    name: 'Luxury Car Wash & Detail',
    category: BusinessCategory.AUTOMOTIVE,
    description: 'High-end car wash with detailing services. Premium location with consistent traffic. Automated systems.',
    location: { city: 'Miami', state: 'FL', country: 'USA' },
    metrics: { askingPrice: 890000, grossRevenue: 1250000, cashFlow: 325000 },
    yearEstablished: 2014,
    employees: 18,
    tags: ['car wash', 'automated', 'high traffic']
  },
  {
    id: '18',
    name: 'Auto Repair Shop',
    category: BusinessCategory.AUTOMOTIVE,
    description: 'Full-service auto repair with 4 bays. ASE certified mechanics, loyal customer base. All equipment included.',
    location: { city: 'Houston', state: 'TX', country: 'USA' },
    metrics: { askingPrice: 625000, grossRevenue: 825000, cashFlow: 185000 },
    yearEstablished: 2011,
    employees: 8,
    tags: ['auto repair', 'certified', 'equipment']
  },
  {
    id: '19',
    name: 'Oil Change Express (3 locations)',
    category: BusinessCategory.AUTOMOTIVE,
    description: 'Quick lube chain with 3 locations. High-traffic areas, membership program. Strong margins.',
    location: { city: 'Las Vegas', state: 'NV', country: 'USA' },
    metrics: { askingPrice: 1450000, grossRevenue: 1950000, cashFlow: 425000 },
    yearEstablished: 2013,
    employees: 24,
    tags: ['oil change', 'multi-location', 'membership']
  },
  {
    id: '20',
    name: 'Window Tinting Shop',
    category: BusinessCategory.AUTOMOTIVE,
    description: 'Automotive and residential window tinting. Commercial contracts. Top-rated online reviews.',
    location: { city: 'Phoenix', state: 'AZ', country: 'USA' },
    metrics: { askingPrice: 195000, grossRevenue: 285000, cashFlow: 95000 },
    yearEstablished: 2018,
    employees: 4,
    tags: ['window tinting', 'automotive', 'commercial']
  },
  {
    id: '21',
    name: 'Mobile Tire Service',
    category: BusinessCategory.AUTOMOTIVE,
    description: 'Mobile tire installation and repair. Fleet of 3 vans. Corporate and residential clients.',
    location: { city: 'Charlotte', state: 'NC', country: 'USA' },
    metrics: { askingPrice: 325000, grossRevenue: 485000, cashFlow: 145000 },
    yearEstablished: 2017,
    employees: 7,
    tags: ['mobile', 'tires', 'fleet']
  },
  {
    id: '22',
    name: 'Collision Repair Center',
    category: BusinessCategory.AUTOMOTIVE,
    description: 'Full collision repair facility. Insurance DRP relationships, modern equipment. Strong reputation.',
    location: { city: 'Portland', state: 'OR', country: 'USA' },
    metrics: { askingPrice: 1250000, grossRevenue: 1650000, cashFlow: 385000 },
    yearEstablished: 2010,
    employees: 16,
    tags: ['collision', 'insurance', 'equipment']
  },
  {
    id: '23',
    name: 'Truck Accessories Shop',
    category: BusinessCategory.AUTOMOTIVE,
    description: 'Retail and installation of truck accessories. Strong online sales component. Loyal customer base.',
    location: { city: 'Denver', state: 'CO', country: 'USA' },
    metrics: { askingPrice: 425000, grossRevenue: 625000, cashFlow: 165000 },
    yearEstablished: 2016,
    employees: 8,
    tags: ['truck', 'retail', 'installation']
  },
  {
    id: '24',
    name: 'Performance Auto Shop',
    category: BusinessCategory.AUTOMOTIVE,
    description: 'Specializes in performance upgrades and tuning. Enthusiast customer base. Online following.',
    location: { city: 'Los Angeles', state: 'CA', country: 'USA' },
    metrics: { askingPrice: 525000, grossRevenue: 725000, cashFlow: 175000 },
    yearEstablished: 2014,
    employees: 6,
    tags: ['performance', 'tuning', 'enthusiast']
  },
  {
    id: '25',
    name: 'RV Repair & Storage',
    category: BusinessCategory.AUTOMOTIVE,
    description: 'RV repair shop with secure storage facility. Seasonal strong cash flow. Growing market.',
    location: { city: 'Tampa', state: 'FL', country: 'USA' },
    metrics: { askingPrice: 875000, grossRevenue: 1125000, cashFlow: 295000 },
    yearEstablished: 2013,
    employees: 10,
    tags: ['RV', 'storage', 'repair']
  },
  
  // Services (15)
  {
    id: '26',
    name: 'Green Valley Landscaping Co',
    category: BusinessCategory.SERVICES,
    description: 'Full-service landscaping company with 50+ residential contracts and commercial maintenance agreements.',
    location: { city: 'Portland', state: 'OR', country: 'USA' },
    metrics: { askingPrice: 380000, grossRevenue: 520000, cashFlow: 145000 },
    yearEstablished: 2015,
    employees: 12,
    tags: ['landscaping', 'recurring', 'equipment']
  },
  {
    id: '27',
    name: 'Sunshine Daycare Center',
    category: BusinessCategory.SERVICES,
    description: 'Licensed daycare facility for 40 children. Fully renovated facility with modern playground. Waiting list.',
    location: { city: 'Austin', state: 'TX', country: 'USA' },
    metrics: { askingPrice: 650000, grossRevenue: 780000, cashFlow: 195000 },
    yearEstablished: 2012,
    employees: 15,
    tags: ['licensed', 'real estate', 'high demand']
  },
  {
    id: '28',
    name: 'Elite Fitness Studio',
    category: BusinessCategory.SERVICES,
    description: 'Boutique fitness studio with 200+ members. Offers yoga, pilates, and HIIT classes. Strong social media.',
    location: { city: 'Seattle', state: 'WA', country: 'USA' },
    metrics: { askingPrice: 275000, grossRevenue: 420000, cashFlow: 112000 },
    yearEstablished: 2019,
    employees: 6,
    tags: ['fitness', 'membership', 'social media']
  },
  {
    id: '29',
    name: 'QuickFix IT Solutions',
    category: BusinessCategory.SERVICES,
    description: 'Managed IT services for small businesses. 25 active contracts with monthly recurring revenue. Remote-friendly.',
    location: { city: 'Atlanta', state: 'GA', country: 'USA' },
    metrics: { askingPrice: 320000, grossRevenue: 485000, cashFlow: 165000 },
    yearEstablished: 2017,
    employees: 5,
    tags: ['IT', 'SaaS', 'recurring', 'remote']
  },
  {
    id: '30',
    name: 'Mobile Pet Grooming',
    category: BusinessCategory.SERVICES,
    description: 'Fully equipped mobile pet grooming van. Established route with 100+ regular clients. Flexible schedule.',
    location: { city: 'Charlotte', state: 'NC', country: 'USA' },
    metrics: { askingPrice: 95000, grossRevenue: 145000, cashFlow: 68000 },
    yearEstablished: 2020,
    employees: 2,
    tags: ['mobile', 'pet services', 'flexible']
  },
  {
    id: '31',
    name: 'Cleaning Company (Commercial)',
    category: BusinessCategory.SERVICES,
    description: 'Commercial cleaning with 30+ office building contracts. Night cleaning, established routes. Equipment included.',
    location: { city: 'Dallas', state: 'TX', country: 'USA' },
    metrics: { askingPrice: 425000, grossRevenue: 625000, cashFlow: 175000 },
    yearEstablished: 2014,
    employees: 22,
    tags: ['cleaning', 'commercial', 'recurring']
  },
  {
    id: '32',
    name: 'HVAC Service Company',
    category: BusinessCategory.SERVICES,
    description: 'Residential HVAC service and installation. Licensed technicians, fleet of trucks. Strong summer revenue.',
    location: { city: 'Phoenix', state: 'AZ', country: 'USA' },
    metrics: { askingPrice: 825000, grossRevenue: 1150000, cashFlow: 285000 },
    yearEstablished: 2011,
    employees: 14,
    tags: ['HVAC', 'licensed', 'seasonal']
  },
  {
    id: '33',
    name: 'Residential Cleaning Service',
    category: BusinessCategory.SERVICES,
    description: 'Recurring residential cleaning business. 150+ clients, weekly and bi-weekly schedules. Great reviews.',
    location: { city: 'San Diego', state: 'CA', country: 'USA' },
    metrics: { askingPrice: 185000, grossRevenue: 285000, cashFlow: 95000 },
    yearEstablished: 2018,
    employees: 8,
    tags: ['residential', 'cleaning', 'recurring']
  },
  {
    id: '34',
    name: 'Plumbing Service',
    category: BusinessCategory.SERVICES,
    description: 'Licensed plumbing company with residential and commercial clients. 24/7 emergency service premium.',
    location: { city: 'Chicago', state: 'IL', country: 'USA' },
    metrics: { askingPrice: 625000, grossRevenue: 875000, cashFlow: 215000 },
    yearEstablished: 2013,
    employees: 10,
    tags: ['plumbing', 'licensed', 'emergency']
  },
  {
    id: '35',
    name: 'Tutoring Center',
    category: BusinessCategory.SERVICES,
    description: 'Educational tutoring center with established curriculum. 80+ students. Strong test score improvements.',
    location: { city: 'Boston', state: 'MA', country: 'USA' },
    metrics: { askingPrice: 295000, grossRevenue: 425000, cashFlow: 125000 },
    yearEstablished: 2016,
    employees: 12,
    tags: ['education', 'tutoring', 'curriculum']
  },
  {
    id: '36',
    name: 'Pool Service Route',
    category: BusinessCategory.SERVICES,
    description: 'Weekly pool maintenance route with 120 residential clients. Equipment and chemicals included.',
    location: { city: 'Orlando', state: 'FL', country: 'USA' },
    metrics: { askingPrice: 225000, grossRevenue: 325000, cashFlow: 115000 },
    yearEstablished: 2015,
    employees: 4,
    tags: ['pool service', 'recurring', 'seasonal']
  },
  {
    id: '37',
    name: 'Pest Control Company',
    category: BusinessCategory.SERVICES,
    description: 'Licensed pest control with residential and commercial routes. Monthly recurring revenue model.',
    location: { city: 'Houston', state: 'TX', country: 'USA' },
    metrics: { askingPrice: 525000, grossRevenue: 725000, cashFlow: 195000 },
    yearEstablished: 2012,
    employees: 12,
    tags: ['pest control', 'licensed', 'recurring']
  },
  {
    id: '38',
    name: 'Wedding Planning Business',
    category: BusinessCategory.SERVICES,
    description: 'Established wedding planning with vendor relationships. 20-25 weddings annually. Strong margins.',
    location: { city: 'Nashville', state: 'TN', country: 'USA' },
    metrics: { askingPrice: 175000, grossRevenue: 285000, cashFlow: 95000 },
    yearEstablished: 2017,
    employees: 3,
    tags: ['weddings', 'events', 'seasonal']
  },
  {
    id: '39',
    name: 'Security Guard Service',
    category: BusinessCategory.SERVICES,
    description: 'Armed and unarmed security guards. Commercial contracts with property management companies.',
    location: { city: 'Las Vegas', state: 'NV', country: 'USA' },
    metrics: { askingPrice: 625000, grossRevenue: 925000, cashFlow: 205000 },
    yearEstablished: 2014,
    employees: 28,
    tags: ['security', 'licensed', 'commercial']
  },
  {
    id: '40',
    name: 'Dog Walking & Pet Sitting',
    category: BusinessCategory.SERVICES,
    description: 'Dog walking and pet sitting business with app. 200+ clients, recurring daily walks. Great reviews.',
    location: { city: 'San Francisco', state: 'CA', country: 'USA' },
    metrics: { askingPrice: 165000, grossRevenue: 245000, cashFlow: 85000 },
    yearEstablished: 2019,
    employees: 8,
    tags: ['pet care', 'app', 'recurring']
  },
  
  // Retail (10)
  {
    id: '41',
    name: 'Vintage Boutique',
    category: BusinessCategory.RETAIL,
    description: 'Curated vintage clothing and accessories store. Strong online presence with e-commerce. Featured in magazines.',
    location: { city: 'Nashville', state: 'TN', country: 'USA' },
    metrics: { askingPrice: 180000, grossRevenue: 295000, cashFlow: 78000 },
    yearEstablished: 2021,
    employees: 4,
    tags: ['retail', 'e-commerce', 'vintage']
  },
  {
    id: '42',
    name: 'Bike Shop',
    category: BusinessCategory.RETAIL,
    description: 'Full-service bike shop with sales, repairs, and rentals. Prime location on popular trail.',
    location: { city: 'Boulder', state: 'CO', country: 'USA' },
    metrics: { askingPrice: 425000, grossRevenue: 625000, cashFlow: 155000 },
    yearEstablished: 2014,
    employees: 8,
    tags: ['bikes', 'retail', 'service']
  },
  {
    id: '43',
    name: 'Vape Shop',
    category: BusinessCategory.RETAIL,
    description: 'Vape and CBD products retail store. High-traffic location, loyal customer base. Strong margins.',
    location: { city: 'Tampa', state: 'FL', country: 'USA' },
    metrics: { askingPrice: 225000, grossRevenue: 385000, cashFlow: 105000 },
    yearEstablished: 2018,
    employees: 5,
    tags: ['vape', 'CBD', 'retail']
  },
  {
    id: '44',
    name: 'Sporting Goods Store',
    category: BusinessCategory.RETAIL,
    description: 'Local sporting goods store with team sales. Established community presence. Equipment and inventory.',
    location: { city: 'Minneapolis', state: 'MN', country: 'USA' },
    metrics: { askingPrice: 525000, grossRevenue: 785000, cashFlow: 165000 },
    yearEstablished: 2010,
    employees: 10,
    tags: ['sporting goods', 'team sales', 'community']
  },
  {
    id: '45',
    name: 'Gift Shop & Souvenirs',
    category: BusinessCategory.RETAIL,
    description: 'Tourist gift shop in high-traffic area. Strong seasonal revenue. Unique local products.',
    location: { city: 'Santa Fe', state: 'NM', country: 'USA' },
    metrics: { askingPrice: 285000, grossRevenue: 425000, cashFlow: 115000 },
    yearEstablished: 2013,
    employees: 6,
    tags: ['gifts', 'tourist', 'seasonal']
  },
  {
    id: '46',
    name: 'Bookstore & Cafe',
    category: BusinessCategory.RETAIL,
    description: 'Independent bookstore with coffee bar. Community events, book clubs. Loyal following.',
    location: { city: 'Portland', state: 'ME', country: 'USA' },
    metrics: { askingPrice: 325000, grossRevenue: 485000, cashFlow: 95000 },
    yearEstablished: 2015,
    employees: 8,
    tags: ['bookstore', 'cafe', 'community']
  },
  {
    id: '47',
    name: 'Pet Supply Store',
    category: BusinessCategory.RETAIL,
    description: 'Premium pet supply store with grooming services. Loyal customer base, subscription boxes.',
    location: { city: 'Austin', state: 'TX', country: 'USA' },
    metrics: { askingPrice: 395000, grossRevenue: 575000, cashFlow: 145000 },
    yearEstablished: 2016,
    employees: 9,
    tags: ['pet supplies', 'grooming', 'subscription']
  },
  {
    id: '48',
    name: 'Smoke Shop',
    category: BusinessCategory.RETAIL,
    description: 'Tobacco and smoking accessories retail. High-traffic corner location. Strong daily sales.',
    location: { city: 'Detroit', state: 'MI', country: 'USA' },
    metrics: { askingPrice: 195000, grossRevenue: 325000, cashFlow: 95000 },
    yearEstablished: 2017,
    employees: 4,
    tags: ['smoke shop', 'retail', 'high traffic']
  },
  {
    id: '49',
    name: 'Toy Store',
    category: BusinessCategory.RETAIL,
    description: 'Specialty toy store focusing on educational and unique toys. Birthday party hosting.',
    location: { city: 'Madison', state: 'WI', country: 'USA' },
    metrics: { askingPrice: 275000, grossRevenue: 425000, cashFlow: 95000 },
    yearEstablished: 2014,
    employees: 7,
    tags: ['toys', 'educational', 'parties']
  },
  {
    id: '50',
    name: 'Outdoor Gear Shop',
    category: BusinessCategory.RETAIL,
    description: 'Outdoor recreation gear and apparel. Rental equipment division. Near national park.',
    location: { city: 'Asheville', state: 'NC', country: 'USA' },
    metrics: { askingPrice: 625000, grossRevenue: 875000, cashFlow: 195000 },
    yearEstablished: 2012,
    employees: 12,
    tags: ['outdoor', 'rentals', 'tourism']
  },
  
  // Real Estate & Property Management (10)
  {
    id: '51',
    name: 'Riverside Property Management',
    category: BusinessCategory.REAL_ESTATE,
    description: 'Property management company handling 45 residential units. Established processes and reliable tenant base.',
    location: { city: 'Phoenix', state: 'AZ', country: 'USA' },
    metrics: { askingPrice: 425000, grossRevenue: 580000, cashFlow: 185000 },
    yearEstablished: 2016,
    employees: 7,
    tags: ['property management', 'real estate', 'recurring']
  },
  {
    id: '52',
    name: 'Self-Storage Facility',
    category: BusinessCategory.REAL_ESTATE,
    description: '150-unit climate-controlled storage facility. 85% occupancy, minimal overhead. Real estate included.',
    location: { city: 'Jacksonville', state: 'FL', country: 'USA' },
    metrics: { askingPrice: 1850000, grossRevenue: 425000, cashFlow: 285000 },
    yearEstablished: 2010,
    employees: 2,
    tags: ['storage', 'real estate', 'passive']
  },
  {
    id: '53',
    name: 'RV Park & Campground',
    category: BusinessCategory.REAL_ESTATE,
    description: '40-space RV park with amenities. Near popular attractions. Strong seasonal bookings.',
    location: { city: 'Sedona', state: 'AZ', country: 'USA' },
    metrics: { askingPrice: 1650000, grossRevenue: 485000, cashFlow: 325000 },
    yearEstablished: 2009,
    employees: 4,
    tags: ['RV park', 'tourism', 'seasonal']
  },
  {
    id: '54',
    name: 'Commercial Property Portfolio',
    category: BusinessCategory.REAL_ESTATE,
    description: '3 commercial buildings with long-term tenants. Triple-net leases, stable income.',
    location: { city: 'Indianapolis', state: 'IN', country: 'USA' },
    metrics: { askingPrice: 2150000, grossRevenue: 385000, cashFlow: 295000 },
    yearEstablished: 2008,
    employees: 1,
    tags: ['commercial', 'NNN lease', 'passive']
  },
  {
    id: '55',
    name: 'Vacation Rental Management',
    category: BusinessCategory.REAL_ESTATE,
    description: 'Manages 25 vacation rental properties. Full-service management, strong booking rates.',
    location: { city: 'Charleston', state: 'SC', country: 'USA' },
    metrics: { askingPrice: 325000, grossRevenue: 485000, cashFlow: 145000 },
    yearEstablished: 2017,
    employees: 6,
    tags: ['vacation rental', 'management', 'tourism']
  },
  {
    id: '56',
    name: 'Mini Golf & Go-Karts',
    category: BusinessCategory.REAL_ESTATE,
    description: 'Family entertainment center with mini golf and go-karts. Real estate included. Strong summer season.',
    location: { city: 'Myrtle Beach', state: 'SC', country: 'USA' },
    metrics: { askingPrice: 1250000, grossRevenue: 625000, cashFlow: 285000 },
    yearEstablished: 2011,
    employees: 12,
    tags: ['entertainment', 'real estate', 'seasonal']
  },
  {
    id: '57',
    name: 'Car Wash (Real Estate)',
    category: BusinessCategory.REAL_ESTATE,
    description: 'Automated car wash with real estate. High-traffic location, membership program. Absentee owner.',
    location: { city: 'Raleigh', state: 'NC', country: 'USA' },
    metrics: { askingPrice: 1450000, grossRevenue: 485000, cashFlow: 325000 },
    yearEstablished: 2013,
    employees: 3,
    tags: ['car wash', 'real estate', 'passive']
  },
  {
    id: '58',
    name: 'Laundromat Chain',
    category: BusinessCategory.REAL_ESTATE,
    description: '3 laundromats with new equipment. Card-operated, security cameras. Semi-absentee.',
    location: { city: 'Columbus', state: 'OH', country: 'USA' },
    metrics: { askingPrice: 825000, grossRevenue: 395000, cashFlow: 265000 },
    yearEstablished: 2015,
    employees: 2,
    tags: ['laundromat', 'multi-unit', 'passive']
  },
  {
    id: '59',
    name: 'Marina & Boat Storage',
    category: BusinessCategory.REAL_ESTATE,
    description: '50-slip marina with dry storage. Long-term slip renters. Restaurant lease income.',
    location: { city: 'Annapolis', state: 'MD', country: 'USA' },
    metrics: { askingPrice: 2450000, grossRevenue: 625000, cashFlow: 425000 },
    yearEstablished: 2006,
    employees: 5,
    tags: ['marina', 'real estate', 'waterfront']
  },
  {
    id: '60',
    name: 'Mobile Home Park',
    category: BusinessCategory.REAL_ESTATE,
    description: '75-pad mobile home park. City utilities, long-term residents. Stable cash flow.',
    location: { city: 'Tucson', state: 'AZ', country: 'USA' },
    metrics: { askingPrice: 1950000, grossRevenue: 425000, cashFlow: 315000 },
    yearEstablished: 2005,
    employees: 2,
    tags: ['mobile home', 'real estate', 'passive']
  }
];
