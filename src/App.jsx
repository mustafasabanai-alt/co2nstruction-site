import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Flame, Leaf, Wind, Volume2, Wrench, Shield, Ruler, Heart, DollarSign, Feather,
  Building2, BrickWall, Layers, Droplet, Paintbrush, VolumeX, Thermometer, CloudRain
} from 'lucide-react';

const heroImage = '/images/hero.jpg';
const aacImage = '/images/aac-blocks.jpg';
const fiberImage = '/images/fiber-cement.jpg';
const cbpbImage = '/images/cbpb.jpg';
const aluminiumImage = '/images/aluminium.jpg';

function Co2nstructionApp() {
  return (
    <Router basename="/">
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/aac-blocks" element={<AACBlocks />} />
            <Route path="/products/fiber-cement-boards" element={<FiberCementBoards />} />
            <Route path="/products/cbpb" element={<CBPB />} />
            <Route path="/products/aluminium-profiles" element={<AluminiumProfiles />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

function Header() {
  return (
    <header className="bg-white/90 backdrop-blur shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
        <Link to="/" className="text-2xl font-extrabold tracking-tight text-green-700">CO₂nstruction</Link>
        <div className="flex gap-6 text-gray-700 font-medium">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'text-green-700 font-semibold' : '')}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'text-green-700 font-semibold' : '')}>About</NavLink>
          <NavLink to="/products" className={({ isActive }) => (isActive ? 'text-green-700 font-semibold' : '')}>Products</NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'text-green-700 font-semibold' : '')}>Contact</NavLink>
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-white text-center py-8 mt-10">
      <p>© {new Date().getFullYear()} CO₂nstruction • Low-Carbon Building Materials</p>
      <p className="text-gray-400 mt-2 text-sm">Designed for a sustainable future</p>
    </footer>
  );
}

function Hero({ image, title, subtitle, ctaText, ctaHref }) {
  return (
    <section className="relative overflow-hidden">
      <img src={image} alt="Hero" className="absolute inset-0 w-full h-full object-cover -z-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/30 -z-10" />
      <div className="max-w-5xl mx-auto px-6 py-28 text-center">
        <h1 className="text-white text-5xl font-extrabold mb-6 drop-shadow">{title}</h1>
        <p className="text-gray-100 text-lg mb-8 max-w-2xl mx-auto">{subtitle}</p>
        {ctaText && (
          <Link to={ctaHref} className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-semibold transition">
            {ctaText}
          </Link>
        )}
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <Hero
        image={heroImage}
        title="Building a Low-Carbon Future"
        subtitle="Innovative materials for energy-efficient, resilient and sustainable construction."
        ctaText="Explore Products"
        ctaHref="/products"
      />
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
          <h3 className="text-2xl font-semibold text-green-700 mb-3">Why CO₂nstruction?</h3>
          <p className="text-gray-700">We curate modern, low-carbon materials that balance performance, design, and sustainability. From AAC Blocks to Aluminium Profiles, every product aims to reduce embodied carbon while improving thermal, fire and acoustic performance.</p>
        </div>
        <div className="bg-green-50 rounded-2xl p-8 shadow-sm border border-green-100">
          <h3 className="text-2xl font-semibold text-green-700 mb-3">What you’ll find</h3>
          <ul className="text-gray-700 space-y-2 list-disc list-inside">
            <li>Clear advantages & application areas</li>
            <li>Consistent, elegant visuals</li>
            <li>Contact & consultation for your projects</li>
          </ul>
        </div>
      </section>
    </>
  );
}

function About() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold text-green-700 mb-6 text-center">About Us</h2>
      <p className="text-gray-700 text-lg leading-relaxed mb-6 text-center max-w-3xl mx-auto">
        CO₂nstruction supplies next-generation, low-carbon building materials that empower architects, contractors and developers to build responsibly. Our portfolio focuses on embodied-carbon reduction without compromising durability, safety or aesthetics.
      </p>
      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <AboutCard icon={Leaf} title="Sustainability" text="Materials selected to lower embodied carbon and support circularity." />
        <AboutCard icon={Shield} title="Performance" text="Verified thermal, fire and acoustic characteristics for modern codes." />
        <AboutCard icon={Ruler} title="Design" text="Clean, contemporary look and flexible systems for architects." />
      </div>
    </section>
  );
}

function AboutCard({ icon: Icon, title, text }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 text-center">
      <Icon className="w-8 h-8 text-green-700 mx-auto mb-3" />
      <h4 className="font-semibold text-green-700 mb-1">{title}</h4>
      <p className="text-gray-700 text-sm">{text}</p>
    </div>
  );
}

function Products() {
  return (
    <section className="max-w-6xl mx-auto py-20 px-6">
      <h2 className="text-4xl font-semibold text-center text-green-700 mb-12">Our Product Range</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <ProductCard title="AAC Blocks" link="/products/aac-blocks" image={aacImage} />
        <ProductCard title="Fiber-Cement Boards" link="/products/fiber-cement-boards" image={fiberImage} />
        <ProductCard title="Cement-Bonded Particle Boards (CBPB)" link="/products/cbpb" image={cbpbImage} />
        <ProductCard title="Aluminium Profiles" link="/products/aluminium-profiles" image={aluminiumImage} />
      </div>
    </section>
  );
}

function ProductCard({ title, link, image }) {
  return (
    <Link to={link} className="group bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition block">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-6 text-center">
        <h3 className="text-lg font-semibold text-green-700 mb-1 group-hover:underline">{title}</h3>
        <p className="text-sm text-gray-600">View details →</p>
      </div>
    </Link>
  );
}

function Contact() {
  return (
    <section className="text-center py-20 px-6 bg-green-700 text-white">
      <h2 className="text-4xl font-semibold mb-4">Contact Us</h2>
      <p className="text-gray-100 text-lg mb-8 max-w-2xl mx-auto">Share your project details or request a consultation — our team will respond promptly.</p>
      <a href="mailto:sales@co2nstruction.com" className="inline-block bg-white text-green-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition">sales@co2nstruction.com</a>
      <div className="mt-10 space-y-2 text-gray-100">
        <p><strong>Address:</strong> Dumlupınar Blv. Next Level No:3/A-11, 06520 Ankara / Türkiye</p>
        <p><strong>Phone:</strong> 0 (312) 870 13 46</p>
      </div>
    </section>
  );
}

function PageHeader({ title }) {
  const navigate = useNavigate();
  return (
    <div className="max-w-6xl mx-auto px-6 pt-10 pb-6 flex items-center justify-between">
      <nav className="text-sm text-gray-500"><Link to="/products" className="hover:underline">Products</Link> <span className="mx-1">/</span> <span className="text-gray-700">{title}</span></nav>
      <button onClick={() => navigate(-1)} className="text-sm text-green-700 hover:underline">← Back</button>
    </div>
  );
}

function ProductPage({ title, description, image, advantages, applications }) {
  return (
    <section>
      <PageHeader title={title} />
      <div className="max-w-6xl mx-auto px-6">
        <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200 mb-8">
          <img src={image} alt={title} className="w-full h-80 object-cover" />
        </div>
        <h2 className="text-4xl font-semibold text-green-700 mb-4 text-center">{title}</h2>
        <p className="text-gray-700 text-lg leading-relaxed mb-12 text-center max-w-3xl mx-auto">{description}</p>

        <SectionTitle>Advantages</SectionTitle>
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {advantages.map((a, i) => (
            <AdvantageCard key={i} icon={a.icon} title={a.title} text={a.text} />
          ))}
        </div>

        <SectionTitle>Areas of Application</SectionTitle>
        {Array.isArray(applications?.groups) ? (
          <div className="grid md:grid-cols-2 gap-12">
            {applications.groups.map((g, i) => (
              <ApplicationGroup key={i} title={g.title} items={g.items} footnote={g.footnote} />
            ))}
          </div>
        ) : (
          <ApplicationGroup items={applications?.items || []} />
        )}
      </div>
    </section>
  );
}

function SectionTitle({ children }) {
  return <h3 className="text-3xl font-semibold text-gray-800 mb-6 text-center">{children}</h3>;
}

function AdvantageCard({ icon: Icon, title, text }) {
  return (
    <div className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition">
      {Icon && <Icon className="text-green-700 w-6 h-6 shrink-0" />}
      <div>
        <h4 className="text-lg font-semibold text-green-700 mb-1">{title}</h4>
        <p className="text-gray-700 text-sm leading-relaxed">{text}</p>
      </div>
    </div>
  );
}

function ApplicationGroup({ title, items, footnote }) {
  return (
    <div className="bg-green-50 rounded-2xl p-6 border border-green-100 shadow-sm">
      {title && <h4 className="text-2xl font-semibold text-green-700 mb-4 text-center">{title}</h4>}
      <div className="grid sm:grid-cols-2 gap-4">
        {items.map((it, i) => (
          <div key={i} className="flex flex-col items-center text-center p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition">
            {it.icon && <it.icon className="text-green-700 w-6 h-6 mb-2" />}
            <p className="text-gray-700 text-sm font-medium">{it.title}</p>
          </div>
        ))}
      </div>
      {footnote && <p className="text-xs text-gray-500 text-center mt-4">{footnote}</p>}
    </div>
  );
}

function AACBlocks() {
  const advantages = [
    { icon: Wind, title: 'High Thermal Insulation', text: 'Delivers superior thermal performance; helps meet energy code limits when used at correct thickness.' },
    { icon: Flame, title: 'Fire Protection', text: 'A1 non-combustible; will not ignite and does not emit toxic gases, smoke or molten droplets.' },
    { icon: Leaf, title: 'Ecological Product', text: 'Produced from natural raw materials (quartzite, cement, lime, water); production and site waste are recyclable.' },
    { icon: Feather, title: 'Lightweight', text: 'Lowers structural/seismic loads and speeds up installation and logistics.' },
    { icon: Volume2, title: 'Sound Insulation', text: 'Porous micro-structure provides effective absorption; compliant wall assemblies available.' },
    { icon: Wrench, title: 'Easy & Fast Installation', text: 'Cuts like wood; straightforward details enable quicker, cleaner workmanship.' },
    { icon: Shield, title: 'Durability', text: 'Manufactured to international strength classes; retains performance throughout building life.' },
    { icon: Ruler, title: 'Precise Dimensions', text: 'Millimetric accuracy gives smooth surfaces, reducing plaster thickness and cost.' },
    { icon: Heart, title: 'Healthy Indoor Environment', text: 'Mineral, breathable and vapor-open; regulates indoor humidity and helps prevent mold.' },
    { icon: DollarSign, title: 'Economic Efficiency', text: 'Reduces construction and energy bills; low maintenance over lifetime.' },
  ];
  const applications = {
    items: [
      { icon: BrickWall, title: 'Exterior / Interior Partition Walls' },
      { icon: Building2, title: 'Load-Bearing Masonry Walls' },
      { icon: Flame, title: 'Fire Walls' },
    ],
  };
  return (
    <ProductPage
      title="AAC Blocks"
      description="Autoclaved Aerated Concrete blocks with outstanding thermal, fire and acoustic performance — a lighter, lower-carbon solution for modern walls."
      image={aacImage}
      advantages={advantages}
      applications={applications}
    />
  );
}

function FiberCementBoards() {
  const advantages = [
    { icon: Shield, title: 'Superior Durability', text: 'Resists wind, rain and hail; will not rot, warp, crack or suffer insect damage.' },
    { icon: Flame, title: 'Excellent Fire Resistance', text: 'Composed of >90% non-combustible minerals; helps slow flame spread for improved safety.' },
    { icon: Droplet, title: 'Moisture & Water Resistance', text: 'Will not swell, delaminate or decay in humidity; ideal behind tiles and in exterior use.' },
    { icon: Wrench, title: 'Low Maintenance', text: 'Holds paint well and cleans easily; less upkeep than natural wood.' },
    { icon: Paintbrush, title: 'Aesthetic Versatility', text: 'Smooth or wood-grain textures; pre-finished or site-painted across wide color palettes.' },
    { icon: VolumeX, title: 'Sound Insulation', text: 'Dense composition reduces sound transmission between spaces.' },
  ];
  const applications = {
    items: [
      { icon: Layers, title: 'Exterior Siding & Cladding' },
      { icon: BrickWall, title: 'Interior Wall Lining (wet rooms included)' },
      { icon: Building2, title: 'Flooring & Decking Substrate' },
      { icon: Leaf, title: 'Soffits & Eaves' },
      { icon: Flame, title: 'Fire-Rated Partitions' },
      { icon: Ruler, title: 'False Ceilings' },
    ],
  };
  return (
    <ProductPage
      title="Fiber-Cement Boards"
      description="A high-performance composite for interior and exterior scopes — durable, fire-safe and low-maintenance with broad design freedom."
      image={fiberImage}
      advantages={advantages}
      applications={applications}
    />
  );
}

function CBPB() {
  const advantages = [
    { icon: Paintbrush, title: 'Finishing Material Flexibility', text: 'Use as a finished layer with paint/coatings or wallpapers.' },
    { icon: Layers, title: 'Versatile Backer Board', text: 'Backer for interior and exterior cladding systems.' },
    { icon: Building2, title: 'Floor & Roof Sheathing', text: 'Performs as a structural sheathing layer in floors and roofs.' },
    { icon: Thermometer, title: 'Underfloor Heating Compatibility', text: 'Suitable for heated floor systems.' },
    { icon: Droplet, title: 'Wet Area Tile Backer', text: 'Behind tiles in bathrooms, kitchens and other wet zones.' },
    { icon: Wrench, title: 'Easy to Install & Modify', text: 'Cut, drill and fix with standard tools.' },
    { icon: Feather, title: 'Lightweight & Easy Handling', text: 'Improves site logistics and handling.' },
    { icon: CloudRain, title: 'Weather Protection', text: 'Helps protect the envelope from adverse conditions.' },
    { icon: Volume2, title: 'Thermal & Acoustic Contribution', text: 'Supports heat and sound insulation performance.' },
    { icon: Leaf, title: 'Environment Friendly', text: 'Asbestos-free and recyclable.' },
    { icon: Droplet, title: 'Water & Moisture Resistant', text: 'Resists water and humidity indoors and out.' },
  ];
  const applications = {
    groups: [
      {
        title: 'Interior',
        items: [
          { icon: BrickWall, title: 'Internal Walls' },
          { icon: Ruler, title: 'Floor / Raised Floor' },
          { icon: Building2, title: 'Mezzanine Floor' },
          { icon: Layers, title: 'Indoor Ceilings' },
          { icon: Droplet, title: 'Wet Spaces' },
          { icon: Shield, title: 'Elevator Shaft Walls' },
        ],
      },
      {
        title: 'Exterior',
        items: [
          { icon: BrickWall, title: 'External Walls (*)' },
          { icon: Building2, title: 'Roofs' },
          { icon: Ruler, title: 'Outdoor Ceilings (*)' },
          { icon: Layers, title: 'Soffit & Fascia (*)' },
          { icon: Shield, title: 'Fences & Boundary Walls' },
        ],
        footnote: '(*) Only for prefabricated and light steel buildings.'
      },
    ],
  };
  return (
    <ProductPage
      title="Cement-Bonded Particle Boards (CBPB)"
      description="Ideal building board for prefabricated and steel structures — architectural and constructive solutions from base to roof."
      image={cbpbImage}
      advantages={advantages}
      applications={applications}
  />
    
  );
}

function AluminiumProfiles() {
  const advantages = [
    { icon: Feather, title: 'Lightweight & Strong', text: 'High strength-to-weight ratio reduces structural loads and eases installation.' },
    { icon: Shield, title: 'Corrosion Resistance', text: 'Naturally weather-resistant for long-term durability.' },
    { icon: Layers, title: 'Design Flexibility', text: 'Extrudable into complex shapes; many finish options.' },
    { icon: Thermometer, title: 'Energy Efficiency', text: 'Thermally broken systems enhance façade/window U-values.' },
    { icon: Ruler, title: 'Aesthetic Appeal', text: 'Sleek, contemporary lines for premium architecture.' },
    { icon: Leaf, title: 'Recyclable Material', text: 'Fully recyclable without property loss; supports circularity.' },
    { icon: Wrench, title: 'Low Maintenance', text: 'No rust or peeling; minimal maintenance for decades.' },
    { icon: Wind, title: 'Weather Resistance', text: 'Performs under extreme UV and moisture exposure.' },
    { icon: Volume2, title: 'Sound Insulation', text: 'Integrates with acoustic systems to reduce noise transfer.' },
    { icon: Building2, title: 'Surface Finish Options', text: 'Anodized, powder-coated or painted in various textures.' },
  ];
  const applications = {
    groups: [
      {
        title: 'Interior',
        items: [
          { icon: Layers, title: 'Partition Systems' },
          { icon: Building2, title: 'Interior Glazing Frames' },
          { icon: Ruler, title: 'Decorative Trim & Profiles' },
          { icon: Wrench, title: 'Furniture & Modular Systems' },
        ],
      },
      {
        title: 'Exterior',
        items: [
          { icon: Building2, title: 'Curtain Walls' },
          { icon: Ruler, title: 'Window & Door Frames' },
          { icon: Layers, title: 'Façade Cladding Systems' },
          { icon: Shield, title: 'Roof Edge & Sun Shading' },
          { icon: Feather, title: 'Balustrades & Railings' },
        ],
      },
    ],
  };
  return (
    <ProductPage
      title="Aluminium Profiles"
      description="High-performance structural and decorative profiles for façades, windows, doors and modular frameworks — lightweight, durable and endlessly recyclable."
      image={aluminiumImage}
      advantages={advantages}
      applications={applications}
    />
  );
}

export default Co2nstructionApp;
