import React, { useState, useEffect, useRef } from "react";
import {
  Clock,
  CheckCircle,
  XCircle,
  Trophy,
  BookOpen,
  Brain,
  Calculator,
  ArrowRight,
  RotateCcw,
  Languages,
  Atom,
  Dna,
  FlaskConical,
  Globe,
  Landmark,
  Coins,
  Scale,
  Library,
  Newspaper,
  ChevronLeft,
  Compass,
  Users,
  Binary,
  Calendar,
  ArrowRightLeft,
  ListOrdered,
  Shapes,
  TrendingUp,
  Box,
  Grid,
  Scissors,
  Layers,
  Circle,
  HelpCircle,
  MessageSquare,
  Divide,
  Type,
  Hash,
  Percent,
  Sigma,
  BarChart3,
  PieChart,
  Ruler,
  Triangle,
  Cylinder,
  Anchor,
  PenTool,
  ScrollText,
  SpellCheck,
  Quote,
  Shuffle,
  FileText,
  Search,
  Feather,
  Book,
  Lightbulb,
  Microscope,
  Gavel,
  Sprout,
  Flag,
  Map,
  Mountain,
  Sunset,
  Building,
  Wallet,
  TrendingDown,
  Activity,
  Heart,
  Thermometer,
  Zap,
  Radio,
  Monitor,
  Music,
  Star,
  Bot,
  Loader2,
  PlayCircle,
  Timer,
  Shield,
  Beaker,
  History,
  Trash2,
  Repeat,
} from "lucide-react";

// --- ERROR BOUNDARY ---
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError)
      return (
        <div className="p-8 text-center text-red-600 font-sans bg-red-50 min-h-screen flex flex-col items-center justify-center">
          <h1 className="text-2xl font-bold mb-4">Something went wrong</h1>
          <p className="mb-4">The application encountered an error.</p>
          <pre className="bg-white p-4 rounded shadow text-xs text-left overflow-auto max-w-md">
            {this.state.error?.message}
          </pre>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Refresh Page
          </button>
        </div>
      );
    return this.props.children;
  }
}

// --- 1. SYLLABUS DATA (PURE STRINGS ONLY - NO JSX) ---

const HISTORY_SUBTOPICS = [
  {
    id: "Ancient History",
    label: "Ancient History (प्राचीन भारत)",
    icon: "scroll",
  },
  {
    id: "Medieval History",
    label: "Medieval History (मध्यकालीन भारत)",
    icon: "shield",
  },
  { id: "Modern History", label: "Modern History (आधुनिक भारत)", icon: "flag" },
  { id: "World History", label: "World History (विश्व इतिहास)", icon: "globe" },
];

const HISTORY_CHAPTERS = {
  "Ancient History": [
    {
      id: "Pre-Historic",
      label: "1. Pre-Historic Period (प्रागैतिहासिक काल)",
      icon: "mountain",
    },
    {
      id: "Indus Valley",
      label: "2. Indus Valley Civilization (सिंधु घाटी सभ्यता)",
      icon: "landmark",
    },
    {
      id: "Early Vedic",
      label: "3. Early Vedic Period (पूर्व वैदिक काल)",
      icon: "book",
    },
    {
      id: "Later Vedic",
      label: "4. Later Vedic Period (उत्तर वैदिक काल)",
      icon: "book",
    },
    {
      id: "Mahajanapadas",
      label: "5. Rise of Mahajanapadas (महाजनपदों का उदय)",
      icon: "map",
    },
    { id: "Buddhism", label: "6. Buddhism (बौद्ध धर्म)", icon: "star" },
    { id: "Jainism", label: "7. Jainism (जैन धर्म)", icon: "star" },
    {
      id: "Magadha Empire",
      label: "8. Magadha Empire (मगध साम्राज्य)",
      icon: "crown",
    },
    {
      id: "Foreign Invasions Ancient",
      label: "9. Foreign Invasions (विदेशी आक्रमण)",
      icon: "swords",
    },
    {
      id: "Mauryan",
      label: "10. Mauryan Empire (मौर्य साम्राज्य)",
      icon: "crown",
    },
    {
      id: "Ashoka",
      label: "11. Ashoka & Administration (अशोक एवं प्रशासन)",
      icon: "file",
    },
    {
      id: "Post-Mauryan",
      label: "12. Post-Mauryan Period (मौर्योत्तर काल)",
      icon: "trending",
    },
    {
      id: "Satavahanas",
      label: "13. Satavahana Dynasty (सातवाहन वंश)",
      icon: "coins",
    },
    {
      id: "Foreign Successors",
      label: "14. Indo-Greeks/Kushans (हिंद-यवन/कुषाण)",
      icon: "flag",
    },
    { id: "Sangam Age", label: "15. Sangam Age (संगम काल)", icon: "music" },
    {
      id: "Gupta Empire",
      label: "16. Gupta Empire (गुप्त साम्राज्य)",
      icon: "crown",
    },
    {
      id: "Post-Gupta",
      label: "17. Post-Gupta Period (गुप्तोत्तर काल)",
      icon: "layers",
    },
    { id: "Harsha", label: "18. Vardhana Dynasty (वर्धन वंश)", icon: "user" },
    { id: "Chalukyas", label: "19. Chalukyas (चालुक्य वंश)", icon: "building" },
    { id: "Pallavas", label: "20. Pallavas (पल्लव वंश)", icon: "building" },
    {
      id: "Rashtrakutas",
      label: "21. Rashtrakutas (राष्ट्रकूट वंश)",
      icon: "shield",
    },
    { id: "Cholas", label: "22. Chola Empire (चोल साम्राज्य)", icon: "anchor" },
    {
      id: "Tripartite Struggle",
      label: "23. Tripartite Struggle (त्रिपक्षीय संघर्ष)",
      icon: "swords",
    },
    {
      id: "Ancient Art",
      label: "24. Ancient Art (प्राचीन कला)",
      icon: "feather",
    },
    {
      id: "Ancient Literature",
      label: "25. Ancient Literature (प्राचीन साहित्य)",
      icon: "openbook",
    },
  ],
  "Medieval History": [
    {
      id: "Early Medieval",
      label: "1. Early Medieval Period (पूर्व मध्यकालीन भारत)",
      icon: "shield",
    },
    {
      id: "Arab Turkish",
      label: "2. Arab & Turkish Invasions (अरब और तुर्की आक्रमण)",
      icon: "swords",
    },
    {
      id: "Slave Dynasty",
      label: "3. Slave Dynasty (गुलाम वंश)",
      icon: "crown",
    },
    {
      id: "Khilji Dynasty",
      label: "4. Khilji Dynasty (खिलजी वंश)",
      icon: "flame",
    },
    {
      id: "Tughlaq Dynasty",
      label: "5. Tughlaq Dynasty (तुगलक वंश)",
      icon: "landmark",
    },
    {
      id: "Sayyid Lodi",
      label: "6. Sayyid & Lodi Dynasties (सैय्यद और लोदी वंश)",
      icon: "scroll",
    },
    {
      id: "Sultanate Admin",
      label: "7. Sultanate Administration (सल्तनत प्रशासन)",
      icon: "feather",
    },
    {
      id: "Vijayanagar",
      label: "8. Vijayanagar Empire (विजयनगर साम्राज्य)",
      icon: "building",
    },
    {
      id: "Bahmani",
      label: "9. Bahmani Kingdom (बहमनी साम्राज्य)",
      icon: "map",
    },
    {
      id: "Bhakti Movement",
      label: "10. Bhakti Movement (भक्ति आंदोलन)",
      icon: "music",
    },
    {
      id: "Sufi Movement",
      label: "11. Sufi Movement (सूफी आंदोलन)",
      icon: "flower",
    },
    {
      id: "Mughal Babur",
      label: "12. Mughal: Babur & Humayun (बाबर और हुमायूँ)",
      icon: "swords",
    },
    {
      id: "Sur Dynasty",
      label: "13. Sur Dynasty/Sher Shah (सूर वंश)",
      icon: "shield",
    },
    { id: "Mughal Akbar", label: "14. Mughal: Akbar (अकबर)", icon: "crown" },
    {
      id: "Mughal Jahangir",
      label: "15. Mughal: Jahangir & Shah Jahan (जहांगीर और शाहजहां)",
      icon: "building",
    },
    {
      id: "Mughal Aurangzeb",
      label: "16. Mughal: Aurangzeb (औरंगजेब)",
      icon: "user",
    },
    {
      id: "Mughal Admin",
      label: "17. Mughal Art & Admin (मुगल कला और प्रशासन)",
      icon: "file",
    },
    {
      id: "Marathas",
      label: "18. Maratha Empire (मराठा साम्राज्य)",
      icon: "flag",
    },
    {
      id: "Sikhism",
      label: "19. Rise of Sikhism (सिख धर्म का उदय)",
      icon: "star",
    },
    {
      id: "Later Mughals",
      label: "20. Later Mughals & Decline (उत्तरवर्ती मुगल)",
      icon: "trending",
    },
  ],
  "Modern History": [
    {
      id: "European Advent",
      label: "1. Advent of Europeans (यूरोपीय कंपनियों का आगमन)",
      icon: "map",
    },
    {
      id: "Expansion British",
      label: "2. Expansion of British Power (ब्रिटिश सत्ता का विस्तार)",
      icon: "swords",
    },
    {
      id: "Economic Impact",
      label: "3. Economic Impact of British Rule (आर्थिक प्रभाव)",
      icon: "coins",
    },
    {
      id: "Tribal Peasant",
      label: "4. Tribal & Peasant Uprisings (जनजातीय और किसान विद्रोह)",
      icon: "users",
    },
    {
      id: "1857 Revolt",
      label: "5. Revolt of 1857 (1857 की क्रांति)",
      icon: "flame",
    },
    {
      id: "Social Reforms",
      label: "6. Socio-Religious Reforms (सामाजिक-धार्मिक सुधार)",
      icon: "book",
    },
    {
      id: "Education Dev",
      label: "7. Development of Education (शिक्षा का विकास)",
      icon: "pen",
    },
    {
      id: "Press Dev",
      label: "8. Development of Press (प्रेस का विकास)",
      icon: "newspaper",
    },
    {
      id: "Gov Generals",
      label: "9. Governor Generals & Viceroys (गवर्नर जनरल/वायसराय)",
      icon: "user",
    },
    {
      id: "INC Formation",
      label: "10. Rise of Nationalism & INC (कांग्रेस की स्थापना)",
      icon: "building",
    },
    {
      id: "Moderate Phase",
      label: "11. Moderate Phase 1885-1905 (नरमपंथी चरण)",
      icon: "scroll",
    },
    {
      id: "Bengal Partition",
      label: "12. Partition of Bengal & Swadeshi (बंगाल विभाजन)",
      icon: "map",
    },
    {
      id: "Extremist Phase",
      label: "13. Rise of Extremism & Surat Split (गरमपंथ और सूरत विभाजन)",
      icon: "flame",
    },
    {
      id: "Revolutionary I",
      label: "14. Revolutionary Movement-I (क्रांतिकारी आंदोलन-1)",
      icon: "swords",
    },
    {
      id: "Muslim League",
      label: "15. Muslim League & Morley-Minto (मुस्लिम लीग)",
      icon: "flag",
    },
    {
      id: "Home Rule",
      label: "16. Home Rule & Lucknow Pact (होम रूल/लखनऊ समझौता)",
      icon: "building",
    },
    {
      id: "Gandhian Early",
      label: "17. Gandhian Era - Early Phase (गांधी युग - प्रारंभिक)",
      icon: "user",
    },
    {
      id: "Jallianwala",
      label: "18. Rowlatt Act & Jallianwala (रौलेट/जलियांवाला)",
      icon: "gavel",
    },
    {
      id: "Non Cooperation",
      label: "19. Non-Cooperation & Khilafat (असहयोग/खिलाफत)",
      icon: "users",
    },
    {
      id: "Swaraj Party",
      label: "20. Swaraj Party (स्वराज पार्टी)",
      icon: "building",
    },
    {
      id: "Simon Commission",
      label: "21. Simon Commission & Nehru Report (साइमन कमीशन)",
      icon: "scroll",
    },
    {
      id: "Revolutionary II",
      label: "22. Revolutionary Movement-II (क्रांतिकारी आंदोलन-2)",
      icon: "swords",
    },
    {
      id: "Civil Disobedience",
      label: "23. Civil Disobedience Movement (सविनय अवज्ञा आंदोलन)",
      icon: "flag",
    },
    {
      id: "Round Table",
      label: "24. Round Table Conferences (गोलमेज सम्मेलन)",
      icon: "users",
    },
    {
      id: "Act 1935",
      label: "25. Govt of India Act 1935 (1935 का अधिनियम)",
      icon: "file",
    },
    {
      id: "Provincial Elections",
      label: "26. Provincial Elections 1937 (प्रांतीय चुनाव)",
      icon: "box",
    },
    {
      id: "August Offer",
      label: "27. August Offer & Cripps Mission (अगस्त प्रस्ताव/क्रिप्स)",
      icon: "scroll",
    },
    {
      id: "Quit India",
      label: "28. Quit India Movement (भारत छोड़ो आंदोलन)",
      icon: "flag",
    },
    {
      id: "INA Subhash",
      label: "29. INA & Subhash Chandra Bose (आजाद हिंद फौज)",
      icon: "swords",
    },
    {
      id: "Independence",
      label: "30. Cabinet Mission & Independence (स्वतंत्रता)",
      icon: "flag",
    },
    {
      id: "Gandhian Era Full",
      label: "31. Gandhian Era (Complete) (गांधी युग - पूर्ण अवलोकन)",
      icon: "user",
    },
  ],
  "World History": [
    {
      id: "Renaissance",
      label: "1. Renaissance (पुनर्जागरण)",
      icon: "lightbulb",
    },
    {
      id: "Reformation",
      label: "2. Reformation (धर्म सुधार आंदोलन)",
      icon: "book",
    },
    {
      id: "Enlightenment",
      label: "3. Age of Enlightenment (प्रबोधन काल)",
      icon: "star",
    },
    {
      id: "American Rev",
      label: "4. American Revolution (अमेरिकी क्रांति)",
      icon: "flag",
    },
    {
      id: "French Rev",
      label: "5. French Revolution (फ्रांसीसी क्रांति)",
      icon: "flag",
    },
    {
      id: "Industrial Rev",
      label: "6. Industrial Revolution (औद्योगिक क्रांति)",
      icon: "building",
    },
    {
      id: "Unification Italy",
      label: "7. Unification of Italy (इटली का एकीकरण)",
      icon: "map",
    },
    {
      id: "Unification Germany",
      label: "8. Unification of Germany (जर्मनी का एकीकरण)",
      icon: "map",
    },
    {
      id: "World War I",
      label: "9. World War I (प्रथम विश्व युद्ध)",
      icon: "swords",
    },
    {
      id: "Russian Rev",
      label: "10. Russian Revolution (रूसी क्रांति)",
      icon: "users",
    },
    {
      id: "League of Nations",
      label: "11. League of Nations (राष्ट्र संघ)",
      icon: "globe",
    },
    {
      id: "Fascism Nazism",
      label: "12. Fascism & Nazism (फासीवाद/नाजीवाद)",
      icon: "swords",
    },
    {
      id: "World War II",
      label: "13. World War II (द्वितीय विश्व युद्ध)",
      icon: "swords",
    },
    {
      id: "Chinese Rev",
      label: "14. Chinese Revolution (चीनी क्रांति)",
      icon: "flag",
    },
    { id: "Cold War", label: "15. Cold War (शीत युद्ध)", icon: "activity" },
    {
      id: "Decolonization",
      label: "16. Decolonization/NAM (गुटनिरपेक्ष आंदोलन)",
      icon: "map",
    },
    {
      id: "United Nations",
      label: "17. United Nations (संयुक्त राष्ट्र संघ)",
      icon: "building",
    },
  ],
};

const GEOGRAPHY_SUBTOPICS = [
  {
    id: "Indian Geography",
    label: "Indian Geography (भारत का भूगोल)",
    icon: "map",
  },
  {
    id: "World Geography",
    label: "World Geography (विश्व भूगोल)",
    icon: "globe",
  },
];

const GEOGRAPHY_CHAPTERS = {
  "Indian Geography": [
    {
      id: "India Intro",
      label: "1. General Introduction (सामान्य परिचय)",
      icon: "book",
    },
    {
      id: "Physical Features",
      label: "2. Physical Division: Mountains (भौतिक विभाजन: पर्वत)",
      icon: "mountain",
    },
    {
      id: "Plains Plateaus",
      label: "3. Plains & Plateaus (मैदान और पठार)",
      icon: "layers",
    },
    {
      id: "Coastal Islands",
      label: "4. Coastal Plains & Islands (तटीय मैदान और द्वीप)",
      icon: "map",
    },
    {
      id: "Rivers Himalayan",
      label: "5. Drainage: Himalayan Rivers (हिमालयी नदियाँ)",
      icon: "droplets",
    },
    {
      id: "Rivers Peninsular",
      label: "6. Drainage: Peninsular Rivers (प्रायद्वीपीय नदियाँ)",
      icon: "droplets",
    },
    {
      id: "Lakes Waterfalls",
      label: "7. Lakes & Waterfalls (झीलें और जलप्रपात)",
      icon: "droplets",
    },
    {
      id: "Indian Climate",
      label: "8. Climate & Monsoons (जलवायु और मानसून)",
      icon: "sun",
    },
    {
      id: "Soils of India",
      label: "9. Soils of India (भारत की मिट्टी)",
      icon: "sprout",
    },
    {
      id: "Natural Vegetation",
      label: "10. Natural Vegetation (प्राकृतिक वनस्पति)",
      icon: "sprout",
    },
    {
      id: "Agriculture India",
      label: "11. Agriculture & Animal Husbandry (कृषि/पशुपालन)",
      icon: "sprout",
    },
    {
      id: "Irrigation Projects",
      label: "12. Irrigation & Multi-Purpose Projects (सिंचाई/परियोजनाएं)",
      icon: "activity",
    },
    {
      id: "Minerals India",
      label: "13. Mineral Resources (खनिज संसाधन)",
      icon: "layers",
    },
    {
      id: "Energy Resources",
      label: "14. Energy Resources (ऊर्जा संसाधन)",
      icon: "zap",
    },
    {
      id: "Industries India",
      label: "15. Industries & Manufacturing (उद्योग)",
      icon: "building",
    },
    {
      id: "Transport India",
      label: "16. Transport System (परिवहन तंत्र)",
      icon: "map",
    },
    {
      id: "Census India",
      label: "17. Population & Urbanization (जनसंख्या और नगरीकरण)",
      icon: "users",
    },
    {
      id: "Tribes India",
      label: "18. Tribes of India (भारत की जनजातियां)",
      icon: "users",
    },
    {
      id: "States UTs",
      label: "19. States & Union Territories (राज्य/केंद्र शासित प्रदेश)",
      icon: "map",
    },
    {
      id: "Misc Geography",
      label: "20. Research Centers/Misc (विविध/अनुसंधान केंद्र)",
      icon: "star",
    },
  ],
  "World Geography": [
    {
      id: "Universe",
      label: "1. Universe & Solar System (ब्रह्मांड और सौर मंडल)",
      icon: "sun",
    },
    {
      id: "Earth Origin",
      label: "2. Origin & Evolution of Earth (पृथ्वी की उत्पत्ति)",
      icon: "globe",
    },
    {
      id: "Latitudes Longitudes",
      label: "3. Latitudes & Longitudes (अक्षांश और देशांतर)",
      icon: "map",
    },
    {
      id: "Earth Motions",
      label: "4. Motions of the Earth (पृथ्वी की गतियां)",
      icon: "activity",
    },
    {
      id: "Earth Interior",
      label: "5. Internal Structure of Earth (पृथ्वी की आंतरिक संरचना)",
      icon: "layers",
    },
    {
      id: "Continental Drift",
      label: "6. Continental Drift & Plate Tectonics (महाद्वीपीय विस्थापन)",
      icon: "map",
    },
    {
      id: "Rocks",
      label: "7. Rocks & Rock Cycle (चट्टानें)",
      icon: "mountain",
    },
    {
      id: "Volcanoes Earthquakes",
      label: "8. Volcanoes & Earthquakes (ज्वालामुखी और भूकंप)",
      icon: "activity",
    },
    {
      id: "Landforms Rivers",
      label: "9. Landforms by Rivers (नदियों द्वारा स्थलाकृति)",
      icon: "droplets",
    },
    {
      id: "Landforms Glaciers",
      label: "10. Landforms by Glaciers (हिमनद स्थलाकृति)",
      icon: "mountain",
    },
    {
      id: "Landforms Wind",
      label: "11. Landforms by Wind/Arid (पवन स्थलाकृति)",
      icon: "trending",
    },
    {
      id: "Atmosphere Structure",
      label: "12. Atmosphere Structure (वायुमंडल की संरचना)",
      icon: "cloud",
    },
    {
      id: "Insolation",
      label: "13. Insolation & Heat Budget (सूर्यातप और ऊष्मा बजट)",
      icon: "sun",
    },
    {
      id: "Pressure Belts",
      label: "14. Atmospheric Pressure & Belts (वायुदाब पेटियां)",
      icon: "activity",
    },
    {
      id: "Winds",
      label: "15. Winds & Circulation (पवन संचार)",
      icon: "trending",
    },
    {
      id: "Cyclones",
      label: "16. Cyclones & Anticyclones (चक्रवात और प्रतिचक्रवात)",
      icon: "trending",
    },
    {
      id: "Clouds Rainfall",
      label: "17. Clouds & Precipitation (बादल और वर्षा)",
      icon: "cloud",
    },
    {
      id: "Climate Types",
      label: "18. World Climatic Regions (विश्व जलवायु प्रदेश)",
      icon: "sun",
    },
    {
      id: "Ocean Relief",
      label: "19. Ocean Relief Features (महासागरीय नितल)",
      icon: "globe",
    },
    {
      id: "Ocean Temp Salinity",
      label: "20. Ocean Temp & Salinity (महासागरीय तापमान/लवणता)",
      icon: "thermometer",
    },
    {
      id: "Ocean Currents",
      label: "21. Ocean Currents (महासागरीय धाराएं)",
      icon: "trending",
    },
    {
      id: "Tides",
      label: "22. Tides & Coral Reefs (ज्वार-भाटा और प्रवाल भित्ति)",
      icon: "activity",
    },
    {
      id: "Soils World",
      label: "23. World Soils (विश्व की मिट्टी)",
      icon: "sprout",
    },
    {
      id: "Natural Veg World",
      label: "24. World Natural Vegetation (विश्व वनस्पति)",
      icon: "sprout",
    },
    {
      id: "Agriculture World",
      label: "25. World Agriculture (विश्व कृषि)",
      icon: "sprout",
    },
    {
      id: "Minerals World",
      label: "26. World Mineral Resources (विश्व खनिज संसाधन)",
      icon: "layers",
    },
    {
      id: "Industries World",
      label: "27. World Industries (विश्व उद्योग)",
      icon: "building",
    },
    {
      id: "Transport World",
      label: "28. World Transport (विश्व परिवहन)",
      icon: "map",
    },
    {
      id: "Tribes World",
      label: "29. World Population & Tribes (विश्व जनसंख्या/जनजातियां)",
    },
    {
      id: "Asia",
      label: "30. Continent: Asia (महाद्वीप: एशिया)",
      icon: "globe",
    },
    {
      id: "Africa",
      label: "31. Continent: Africa (महाद्वीप: अफ्रीका)",
      icon: "globe",
    },
    {
      id: "North America",
      label: "32. Continent: North America (उत्तरी अमेरिका)",
      icon: "globe",
    },
    {
      id: "South America",
      label: "33. Continent: South America (दक्षिण अमेरिका)",
      icon: "globe",
    },
    {
      id: "Europe",
      label: "34. Continent: Europe (महाद्वीप: यूरोप)",
      icon: "globe",
    },
    {
      id: "Australia",
      label: "35. Continent: Australia (ऑस्ट्रेलिया)",
      icon: "globe",
    },
    {
      id: "Antarctica",
      label: "36. Continent: Antarctica (अंटार्कटिका)",
      icon: "globe",
    },
    {
      id: "Straits",
      label: "37. Major Straits of World (विश्व के प्रमुख जलडमरूमध्य)",
      icon: "map",
    },
    {
      id: "Lakes Waterfalls",
      label: "38. Lakes & Waterfalls (झीलें और जलप्रपात)",
      icon: "droplets",
    },
    {
      id: "Deserts",
      label: "39. Major Deserts of World (विश्व के प्रमुख मरुस्थल)",
      icon: "sun",
    },
    {
      id: "Grasslands",
      label: "40. World Grasslands (विश्व के घास के मैदान)",
      icon: "sprout",
    },
  ],
};

// --- 3. GENERAL GK SYLLABUS ---
const GK_SYLLABUS = {
  Polity: [
    {
      id: "Historical Background",
      label: "1. Historical Background (ऐतिहासिक पृष्ठभूमि)",
      icon: "book",
    },
    {
      id: "Making of Constitution",
      label: "2. Making of Constitution (संविधान का निर्माण)",
      icon: "book",
    },
    {
      id: "Salient Features",
      label: "3. Salient Features (संविधान की विशेषताएं)",
      icon: "book",
    },
    { id: "Preamble", label: "4. Preamble (प्रस्तावना)", icon: "book" },
    {
      id: "Union & Territory",
      label: "5. Union & Territory (संघ और उसका क्षेत्र)",
      icon: "map",
    },
    { id: "Citizenship", label: "6. Citizenship (नागरिकता)", icon: "user" },
    {
      id: "Fundamental Rights",
      label: "7. Fundamental Rights (मौलिक अधिकार)",
      icon: "scale",
    },
    {
      id: "DPSP",
      label: "8. DPSP (राज्य के नीति निर्देशक तत्व)",
      icon: "scale",
    },
    {
      id: "Fundamental Duties",
      label: "9. Fundamental Duties (मौलिक कर्तव्य)",
      icon: "scale",
    },
    {
      id: "Amendment",
      label: "10. Amendment of Constitution (संविधान संशोधन)",
      icon: "file",
    },
    {
      id: "Basic Structure",
      label: "11. Basic Structure (मूल संरचना)",
      icon: "book",
    },
    {
      id: "Parliamentary System",
      label: "12. Parliamentary System (संसदीय व्यवस्था)",
      icon: "landmark",
    },
    {
      id: "Federal System",
      label: "13. Federal System (संघीय व्यवस्था)",
      icon: "landmark",
    },
    {
      id: "Centre-State",
      label: "14. Centre-State Relations (केंद्र-राज्य संबंध)",
      icon: "arrow",
    },
    {
      id: "Inter-State",
      label: "15. Inter-State Relations (अंतर-राज्यीय संबंध)",
      icon: "arrow",
    },
    {
      id: "Emergency",
      label: "16. Emergency Provisions (आपातकालीन प्रावधान)",
      icon: "file",
    },
    { id: "President", label: "17. President (राष्ट्रपति)", icon: "user" },
    {
      id: "Vice-President",
      label: "18. Vice-President (उप-राष्ट्रपति)",
      icon: "user",
    },
    {
      id: "Prime Minister",
      label: "19. Prime Minister (प्रधानमंत्री)",
      icon: "user",
    },
    {
      id: "Central Council",
      label: "20. Central Council of Ministers (केंद्रीय मंत्रिपरिषद)",
      icon: "users",
    },
    { id: "Parliament", label: "21. Parliament (संसद)", icon: "landmark" },
    {
      id: "Parliamentary Comm",
      label: "22. Parliamentary Committees (संसदीय समितियां)",
      icon: "list",
    },
    {
      id: "Supreme Court",
      label: "23. Supreme Court (सर्वोच्च न्यायालय)",
      icon: "gavel",
    },
    {
      id: "Judicial Review",
      label: "24. Judicial Review (न्यायिक समीक्षा)",
      icon: "gavel",
    },
    { id: "Governor", label: "25. Governor (राज्यपाल)", icon: "user" },
    {
      id: "Chief Minister",
      label: "26. Chief Minister (मुख्यमंत्री)",
      icon: "user",
    },
    {
      id: "State Legislature",
      label: "27. State Legislature (राज्य विधानमंडल)",
      icon: "landmark",
    },
    {
      id: "High Court",
      label: "28. High Court (उच्च न्यायालय)",
      icon: "gavel",
    },
    {
      id: "Subordinate Courts",
      label: "29. Subordinate Courts (अधीनस्थ न्यायालय)",
      icon: "gavel",
    },
    {
      id: "Special Provisions",
      label: "30. Special Provisions for States (विशेष प्रावधान)",
      icon: "file",
    },
    {
      id: "Panchayati Raj",
      label: "31. Panchayati Raj (पंचायती राज)",
      icon: "sprout",
    },
    {
      id: "Municipalities",
      label: "32. Municipalities (नगर पालिका)",
      icon: "landmark",
    },
    {
      id: "Union Territories",
      label: "33. Union Territories (केंद्र शासित प्रदेश)",
      icon: "map",
    },
    {
      id: "Scheduled Areas",
      label: "34. Scheduled & Tribal Areas (अनुसूचित क्षेत्र)",
      icon: "map",
    },
    {
      id: "Election Commission",
      label: "35. Election Commission (चुनाव आयोग)",
      icon: "box",
    },
    {
      id: "UPSC SPSC",
      label: "36. UPSC & SPSC (लोक सेवा आयोग)",
      icon: "openbook",
    },
    {
      id: "Finance Commission",
      label: "37. Finance Commission (वित्त आयोग)",
      icon: "coins",
    },
    { id: "NITI Aayog", label: "38. NITI Aayog (नीति आयोग)", icon: "trending" },
    {
      id: "Constitutional Bodies",
      label: "39. Constitutional Bodies (संवैधानिक निकाय)",
      icon: "book",
    },
    {
      id: "Non-Const Bodies",
      label: "40. Non-Constitutional Bodies (गैर-संवैधानिक निकाय)",
      icon: "book",
    },
  ],
  Economics: [
    {
      id: "Intro Economics",
      label: "1. Introduction to Economics (अर्थशास्त्र का परिचय)",
      icon: "openbook",
    },
    {
      id: "Growth Development",
      label: "2. Economic Growth & Development (आर्थिक संवृद्धि और विकास)",
      icon: "trending",
    },
    {
      id: "National Income",
      label: "3. National Income (राष्ट्रीय आय)",
      icon: "chart",
    },
    {
      id: "Planning India",
      label: "4. Economic Planning in India (भारत में आर्थिक नियोजन)",
      icon: "list",
    },
    {
      id: "NITI Aayog Eco",
      label: "5. NITI Aayog (नीति आयोग)",
      icon: "trending",
    },
    {
      id: "Money Banking",
      label: "6. Money & Banking (मुद्रा और बैंकिंग)",
      icon: "coins",
    },
    {
      id: "RBI Policy",
      label: "7. RBI & Monetary Policy (आरबीआई और मौद्रिक नीति)",
      icon: "building",
    },
    {
      id: "Inflation",
      label: "8. Inflation & Deflation (मुद्रास्फीति और अवस्फीति)",
      icon: "trending",
    },
    {
      id: "Fiscal Budget",
      label: "9. Fiscal Policy & Budget (राजकोषीय नीति और बजट)",
      icon: "file",
    },
    { id: "Taxation", label: "10. Taxation System (कर प्रणाली)", icon: "file" },
    { id: "GST", label: "11. GST (वस्तु एवं सेवा कर)", icon: "file" },
    {
      id: "Financial Market",
      label: "12. Financial Market (वित्तीय बाजार)",
      icon: "chart",
    },
    {
      id: "Stock Market",
      label: "13. Stock Market (शेयर बाजार)",
      icon: "trending",
    },
    {
      id: "Agriculture Eco",
      label: "14. Agriculture & Allied Sectors (कृषि और संबद्ध क्षेत्र)",
      icon: "sprout",
    },
    { id: "Land Reforms", label: "15. Land Reforms (भूमि सुधार)", icon: "map" },
    {
      id: "Green Revolution",
      label: "16. Green Revolution (हरित क्रांति)",
      icon: "sprout",
    },
    {
      id: "Industry",
      label: "17. Industry & Industrial Policy (उद्योग और औद्योगिक नीति)",
      icon: "building",
    },
    {
      id: "Navratna",
      label: "18. Navratna/Maharatna Companies (नवरत्न/महारत्न कंपनियां)",
      icon: "building",
    },
    {
      id: "Service Sector",
      label: "19. Service Sector (सेवा क्षेत्र)",
      icon: "users",
    },
    {
      id: "Foreign Trade",
      label: "20. Foreign Trade & BOP (विदेशी व्यापार)",
      icon: "globe",
    },
    {
      id: "Intl Org",
      label: "21. Intl. Organizations (IMF/WB/WTO) (अंतर्राष्ट्रीय संगठन)",
      icon: "globe",
    },
    {
      id: "Poverty",
      label: "22. Poverty in India (भारत में गरीबी)",
      icon: "trending",
    },
    {
      id: "Unemployment",
      label: "23. Unemployment (बेरोजगारी)",
      icon: "users",
    },
    {
      id: "Census Demo",
      label: "24. Census & Demographics (जनगणना)",
      icon: "users",
    },
    {
      id: "Govt Schemes Eco",
      label: "25. Government Schemes (सरकारी योजनाएं)",
      icon: "file",
    },
    {
      id: "Infrastructure",
      label: "26. Infrastructure (आधारभूत संरचना)",
      icon: "building",
    },
    {
      id: "HDI",
      label: "27. Human Development Index (मानव विकास सूचकांक)",
      icon: "chart",
    },
    {
      id: "Sustainable Dev",
      label: "28. Sustainable Development (सतत विकास)",
      icon: "sprout",
    },
    {
      id: "Microeconomics",
      label: "29. Microeconomics Basics (व्यष्टि अर्थशास्त्र)",
      icon: "book",
    },
    {
      id: "Economic Terms",
      label: "30. Important Economic Terms (आर्थिक शब्दावली)",
      icon: "openbook",
    },
  ],
  Physics: [
    {
      id: "Units & Meas.",
      label: "1. Units & Measurements (मात्रक एवं मापन)",
      icon: "ruler",
    },
    { id: "Motion", label: "2. Motion (गति)", icon: "trending" },
    {
      id: "Force Laws",
      label: "3. Force & Laws of Motion (बल एवं गति के नियम)",
      icon: "activity",
    },
    {
      id: "Work Energy",
      label: "4. Work, Energy & Power (कार्य, ऊर्जा एवं शक्ति)",
      icon: "zap",
    },
    {
      id: "Gravitation",
      label: "5. Gravitation (गुरुत्वाकर्षण)",
      icon: "globe",
    },
    { id: "Pressure", label: "6. Pressure (दाब)", icon: "activity" },
    {
      id: "Surface Tension",
      label: "7. Surface Tension (पृष्ठ तनाव)",
      icon: "layers",
    },
    { id: "Viscosity", label: "8. Viscosity (श्यानता)", icon: "trending" },
    {
      id: "Elasticity",
      label: "9. Elasticity (प्रत्यास्थता)",
      icon: "activity",
    },
    {
      id: "SHM",
      label: "10. Simple Harmonic Motion (सरल आवर्त गति)",
      icon: "activity",
    },
    {
      id: "Wave Motion",
      label: "11. Wave Motion (तरंग गति)",
      icon: "activity",
    },
    { id: "Sound", label: "12. Sound (ध्वनि)", icon: "msg" },
    {
      id: "Heat Temp",
      label: "13. Heat & Temperature (ऊष्मा एवं ताप)",
      icon: "thermometer",
    },
    {
      id: "Thermodynamics",
      label: "14. Thermodynamics (ऊष्मप्रवैगिकी)",
      icon: "thermometer",
    },
    {
      id: "Light Refl",
      label:
        "15. Light - Reflection & Refraction (प्रकाश - परावर्तन एवं अपवर्तन)",
      icon: "lightbulb",
    },
    {
      id: "Lenses Mirrors",
      label: "16. Lenses & Mirrors (लेंस एवं दर्पण)",
      icon: "lightbulb",
    },
    {
      id: "Human Eye",
      label:
        "17. Human Eye & Optical Instruments (मानव नेत्र एवं प्रकाशिक यंत्र)",
      icon: "circle",
    },
    {
      id: "Electrostatics",
      label: "18. Electrostatics (स्थिर वैद्युतिकी)",
      icon: "zap",
    },
    {
      id: "Electric Current",
      label: "19. Electric Current (विद्युत धारा)",
      icon: "zap",
    },
    { id: "Magnetism", label: "20. Magnetism (चुम्बकत्व)", icon: "compass" },
    {
      id: "Nuclear Physics",
      label: "21. Nuclear Physics (नाभिकीय भौतिकी)",
      icon: "atom",
    },
    {
      id: "Electronics",
      label: "22. Electronics (इलेक्ट्रॉनिक्स)",
      icon: "monitor",
    },
    {
      id: "Communication",
      label: "23. Communication Systems (संचार प्रणाली)",
      icon: "radio",
    },
    {
      id: "Inventions",
      label: "24. Important Inventions (प्रमुख आविष्कार)",
      icon: "lightbulb",
    },
    {
      id: "Sci Instruments",
      label: "25. Scientific Instruments (वैज्ञानिक उपकरण)",
      icon: "layers",
    },
  ],
  Chemistry: [
    {
      id: "Matter",
      label: "1. Matter & its States (पदार्थ और उसकी अवस्थाएँ)",
      icon: "layers",
    },
    {
      id: "Atomic Structure",
      label: "2. Atomic Structure (परमाणु संरचना)",
      icon: "atom",
    },
    {
      id: "Radioactivity",
      label: "3. Radioactivity (रेडियोधर्मिता)",
      icon: "activity",
    },
    {
      id: "Chemical Bonding",
      label: "4. Chemical Bonding (रासायनिक बंधन)",
      icon: "anchor",
    },
    {
      id: "Chemical Reactions",
      label: "5. Chemical Reactions (रासायनिक अभिक्रियाएँ)",
      icon: "flask",
    },
    {
      id: "Acid Base Salt",
      label: "6. Acids, Bases & Salts (अम्ल, क्षार और लवण)",
      icon: "flask",
    },
    {
      id: "Periodic Table",
      label: "7. Periodic Table (आवर्त सारणी)",
      icon: "grid",
    },
    {
      id: "Metals",
      label: "8. Metals & Compounds (धातु और यौगिक)",
      icon: "layers",
    },
    {
      id: "Non-Metals",
      label: "9. Non-Metals & Compounds (अधातु और यौगिक)",
      icon: "layers",
    },
    { id: "Metallurgy", label: "10. Metallurgy (धातु कर्म)", icon: "layers" },
    { id: "Alloys", label: "11. Alloys (मिश्र धातु)", icon: "layers" },
    {
      id: "Ores Minerals",
      label: "12. Ores & Minerals (अयस्क और खनिज)",
      icon: "mountain",
    },
    {
      id: "Carbon",
      label: "13. Carbon & Compounds (कार्बन और यौगिक)",
      icon: "dna",
    },
    { id: "Fuels", label: "14. Fuels (ईंधन)", icon: "zap" },
    {
      id: "Polymers",
      label: "15. Man-made Materials (Polymers) (बहुलक)",
      icon: "box",
    },
    {
      id: "Everyday Chem",
      label: "16. Chemistry in Everyday Life (दैनिक जीवन में रसायन)",
      icon: "flask",
    },
    {
      id: "Solutions",
      label: "17. Solutions & Colloids (विलयन और कोलाइड)",
      icon: "layers",
    },
    {
      id: "Electrochemistry",
      label: "18. Electrochemistry (विद्युत रसायन)",
      icon: "zap",
    },
    { id: "Gases", label: "19. Gases & Laws (गैस और नियम)", icon: "trending" },
    {
      id: "Chemical Formulas",
      label: "20. Important Chemical Formulas (रासायनिक सूत्र)",
      icon: "file",
    },
  ],
  Biology: [
    {
      id: "Intro Biology",
      label: "1. Introduction to Biology (जीव विज्ञान का परिचय)",
      icon: "openbook",
    },
    {
      id: "Cell Biology",
      label: "2. Cell Biology (कोशिका विज्ञान)",
      icon: "microscope",
    },
    {
      id: "Cell Division",
      label: "3. Cell Division (कोशिका विभाजन)",
      icon: "scissors",
    },
    { id: "Tissues", label: "4. Tissues (ऊतक)", icon: "layers" },
    {
      id: "Classification",
      label: "5. Classification of Organisms (जीवों का वर्गीकरण)",
      icon: "list",
    },
    {
      id: "Digestive System",
      label: "6. Digestive System (पाचन तंत्र)",
      icon: "activity",
    },
    {
      id: "Respiratory System",
      label: "7. Respiratory System (श्वसन तंत्र)",
      icon: "trending",
    },
    {
      id: "Circulatory System",
      label: "8. Circulatory System (परिसंचरण तंत्र)",
      icon: "heart",
    },
    {
      id: "Excretory System",
      label: "9. Excretory System (उत्सर्जन तंत्र)",
      icon: "flask",
    },
    {
      id: "Nervous System",
      label: "10. Nervous System (तंत्रिका तंत्र)",
      icon: "brain",
    },
    {
      id: "Skeletal System",
      label: "11. Skeletal System (कंकाल तंत्र)",
      icon: "box",
    },
    {
      id: "Endocrine System",
      label: "12. Endocrine System (अंतःस्रावी तंत्र)",
      icon: "thermometer",
    },
    {
      id: "Reproductive System",
      label: "13. Reproductive System (प्रजनन तंत्र)",
      icon: "dna",
    },
    {
      id: "Plant Morphology",
      label: "14. Plant Morphology (पादप आकारिकी)",
      icon: "flower",
    },
    {
      id: "Plant Physiology",
      label: "15. Plant Physiology (पादप कार्यिकी)",
      icon: "sprout",
    },
    {
      id: "Animal Kingdom",
      label: "16. Animal Kingdom (जंतु जगत)",
      icon: "feather",
    },
    { id: "Genetics", label: "17. Genetics (आनुवंशिकी)", icon: "dna" },
    {
      id: "Human Diseases",
      label: "18. Human Diseases (मानव रोग)",
      icon: "circle",
    },
    {
      id: "Nutrition",
      label: "19. Nutrition & Vitamins (पोषण और विटामिन)",
      icon: "sprout",
    },
    {
      id: "Ecology",
      label: "20. Ecology & Environment (पारिस्थितिकी और पर्यावरण)",
      icon: "globe",
    },
  ],
  "Static GK": [
    {
      id: "Parks",
      label: "1. National Parks (राष्ट्रीय उद्यान)",
      icon: "sprout",
    },
    {
      id: "Tiger Reserves",
      label: "2. Tiger Reserves (बाघ अभयारण्य)",
      icon: "trophy",
    },
    {
      id: "Biosphere",
      label: "3. Biosphere Reserves (जैव मंडल)",
      icon: "globe",
    },
    {
      id: "Hotspots",
      label: "4. Biodiversity Hotspots (जैव विविधता हॉटस्पॉट)",
      icon: "activity",
    },
    {
      id: "Sanctuaries",
      label: "5. Wildlife Sanctuaries (वन्यजीव अभयारण्य)",
      icon: "sprout",
    },
    {
      id: "UNESCO",
      label: "6. UNESCO World Heritage Sites (यूनेस्को स्थल)",
      icon: "landmark",
    },
    { id: "Ramsar", label: "7. Ramsar Sites (रामसर स्थल)", icon: "sun" },
    {
      id: "North Festivals",
      label: "8. North India Festivals (उत्तर भारत के त्योहार)",
      icon: "star",
    },
    {
      id: "South Festivals",
      label: "9. South India Festivals (दक्षिण भारत के त्योहार)",
      icon: "star",
    },
    {
      id: "Classical Dance",
      label: "10. Classical Dance (शास्त्रीय नृत्य)",
      icon: "music",
    },
    {
      id: "Dance Artists",
      label: "11. Classical Dance Artists (शास्त्रीय नर्तक)",
      icon: "user",
    },
    {
      id: "North Folk",
      label: "12. North India Folk Dance (उत्तर भारत लोक नृत्य)",
      icon: "music",
    },
    {
      id: "South Folk",
      label: "13. South India Folk Dance (दक्षिण भारत लोक नृत्य)",
      icon: "music",
    },
    {
      id: "Instruments",
      label: "14. Musical Instruments (वाद्य यंत्र)",
      icon: "radio",
    },
    {
      id: "Gharana",
      label: "15. Music & Gharana (संगीत और घराना)",
      icon: "radio",
    },
    {
      id: "Martial Arts",
      label: "16. Martial Arts & Indian Dress (मार्शल आर्ट्स/वेशभूषा)",
      icon: "shield",
    },
    {
      id: "Books",
      label: "17. Books & Authors (पुस्तकें और लेखक)",
      icon: "openbook",
    },
    {
      id: "Organizations",
      label: "18. Important Organizations (प्रमुख संगठन)",
      icon: "building",
    },
    { id: "Awards", label: "19. Awards (पुरस्कार)", icon: "trophy" },
    { id: "Sports", label: "20. Sports (खेल)", icon: "trophy" },
  ],
  "Current Affairs": [
    {
      id: "National Events",
      label: "1. National & Intl. Events (राष्ट्रीय/अंतर्राष्ट्रीय घटनाएं)",
      icon: "flag",
    },
    {
      id: "Economy CA",
      label: "2. Economy & Business (अर्थव्यवस्था)",
      icon: "trending",
    },
    {
      id: "SciTech CA",
      label: "3. Science & Tech (विज्ञान और प्रौद्योगिकी)",
      icon: "atom",
    },
    { id: "Sports CA", label: "4. Sports (खेल)", icon: "trophy" },
    {
      id: "Govt Schemes",
      label: "5. Govt Schemes (सरकारी योजनाएं)",
      icon: "file",
    },
    { id: "Awards CA", label: "6. Awards & Honours (पुरस्कार)", icon: "star" },
    {
      id: "Books CA",
      label: "7. Books & Authors (पुस्तकें और लेखक)",
      icon: "book",
    },
    {
      id: "Person News",
      label: "8. People in News (चर्चित व्यक्ति)",
      icon: "user",
    },
    {
      id: "Days",
      label: "9. Important Days (महत्वपूर्ण दिवस)",
      icon: "calendar",
    },
    {
      id: "Summits",
      label: "10. Summits & Conferences (सम्मेलन)",
      icon: "globe",
    },
    { id: "Environment", label: "11. Environment (पर्यावरण)", icon: "sprout" },
  ],
};

const REASONING_TOPICS = [
  { id: "Analogy", label: "1. Analogy (सादृश्यता)", icon: "arrow" },
  {
    id: "Classification",
    label: "2. Classification (वर्गीकरण)",
    icon: "shapes",
  },
  {
    id: "Coding",
    label: "3. Coding-Decoding (कोडिंग-डिकोडिंग)",
    icon: "binary",
  },
  { id: "Series", label: "4. Series (श्रृंखला)", icon: "list" },
  {
    id: "Missing Number",
    label: "5. Missing Number (लुप्त संख्या)",
    icon: "help",
  },
  {
    id: "Direction",
    label: "6. Direction & Distance (दिशा और दूरी)",
    icon: "compass",
  },
  {
    id: "Blood Relations",
    label: "7. Blood Relations (रक्त संबंध)",
    icon: "users",
  },
  { id: "Ranking", label: "8. Order & Ranking (क्रम व्यवस्था)", icon: "list" },
  {
    id: "Sitting Arrangement",
    label: "9. Sitting Arrangement (बैठक व्यवस्था)",
    icon: "circle",
  },
  { id: "Puzzles", label: "10. Puzzles (पहेली)", icon: "brain" },
  { id: "Syllogism", label: "11. Syllogism (न्याय निगमन)", icon: "brain" },
  {
    id: "Venn Diagrams",
    label: "12. Venn Diagrams (वेन आरेख)",
    icon: "circle",
  },
  { id: "Dice", label: "13. Dice (पासा)", icon: "box" },
  { id: "Cubes", label: "14. Cubes & Cuboids (घन और घनाभ)", icon: "box" },
  { id: "Clock", label: "15. Clock (घड़ी)", icon: "clock" },
  { id: "Calendar", label: "16. Calendar (कैलेंडर)", icon: "calendar" },
  {
    id: "Counting Figures",
    label: "17. Counting Figures (आकृतियों की गणना)",
    icon: "grid",
  },
  {
    id: "Mirror Image",
    label: "18. Mirror/Water Image (दर्पण/जल प्रतिबिंब)",
    icon: "layers",
  },
  {
    id: "Paper Cutting",
    label: "19. Paper Cutting (कागज काटना)",
    icon: "scissors",
  },
  {
    id: "Embedded Figures",
    label: "20. Embedded Figures (छिपी हुई आकृति)",
    icon: "layers",
  },
  {
    id: "Figure Completion",
    label: "21. Figure Completion (आकृति पूर्ति)",
    icon: "grid",
  },
  { id: "Matrix", label: "22. Matrix (मैट्रिक्स)", icon: "grid" },
  {
    id: "Math Operations",
    label: "23. Math Operations (गणितीय संक्रियाएं)",
    icon: "divide",
  },
  {
    id: "Word Formation",
    label: "24. Word Formation (शब्द निर्माण)",
    icon: "type",
  },
  {
    id: "Logical Order",
    label: "25. Logical Order (शब्दों का तार्किक क्रम)",
    icon: "list",
  },
  {
    id: "Alphabet Test",
    label: "26. Alphabet Test (वर्णमाला परीक्षण)",
    icon: "type",
  },
  {
    id: "Data Sufficiency",
    label: "27. Data Sufficiency (आंकड़े पर्याप्तता)",
    icon: "help",
  },
  {
    id: "Decision Making",
    label: "28. Decision Making (निर्णय लेना)",
    icon: "brain",
  },
  {
    id: "Statement & Arg",
    label: "29. Statement & Argument (कथन और तर्क)",
    icon: "msg",
  },
  {
    id: "Statement & Assump",
    label: "30. Statement & Assumption (कथन और पूर्वधारणा)",
    icon: "msg",
  },
  { id: "Inequality", label: "31. Inequality (असमानता)", icon: "divide" },
  {
    id: "Input Output",
    label: "32. Input-Output (इनपुट-आउटपुट)",
    icon: "binary",
  },
];

const MATHS_TOPICS = [
  {
    id: "Number System",
    label: "1. Number System (संख्या पद्धति)",
    icon: "hash",
  },
  { id: "HCF LCM", label: "2. HCF & LCM (ल.स. और म.स.)", icon: "divide" },
  { id: "Simplification", label: "3. Simplification (सरलीकरण)", icon: "calc" },
  {
    id: "Power Indices",
    label: "4. Power, Indices & Surds (घात, घातांक और करणी)",
    icon: "binary",
  },
  { id: "Average", label: "5. Average (औसत)", icon: "scale" },
  {
    id: "Ratio",
    label: "6. Ratio & Proportion (अनुपात और समानुपात)",
    icon: "divide",
  },
  { id: "Mixture", label: "7. Mixture & Alligation (मिश्रण)", icon: "flask" },
  { id: "Partnership", label: "8. Partnership (साझेदारी)", icon: "users" },
  { id: "Percentage", label: "9. Percentage (प्रतिशत)", icon: "percent" },
  {
    id: "Profit Loss",
    label: "10. Profit & Loss (लाभ और हानि)",
    icon: "trending",
  },
  { id: "Discount", label: "11. Discount (बट्टा)", icon: "percent" },
  {
    id: "Simple Interest",
    label: "12. Simple Interest (साधारण ब्याज)",
    icon: "coins",
  },
  {
    id: "Compound Interest",
    label: "13. Compound Interest (चक्रवृद्धि ब्याज)",
    icon: "coins",
  },
  { id: "Time Work", label: "14. Time & Work (समय और कार्य)", icon: "clock" },
  {
    id: "Pipe Cistern",
    label: "15. Pipe & Cistern (नल और टंकी)",
    icon: "cylinder",
  },
  {
    id: "Time Distance",
    label: "16. Time, Speed & Distance (समय, चाल और दूरी)",
    icon: "activity",
  },
  { id: "Trains", label: "17. Problems on Trains (रेलगाड़ी)", icon: "arrow" },
  { id: "Boats", label: "18. Boats & Streams (नाव और धारा)", icon: "anchor" },
  {
    id: "Mensuration 2D",
    label: "19. Mensuration 2D (क्षेत्रमिति 2D)",
    icon: "ruler",
  },
  {
    id: "Mensuration 3D",
    label: "20. Mensuration 3D (क्षेत्रमिति 3D)",
    icon: "box",
  },
  {
    id: "Trigonometry",
    label: "21. Trigonometry (त्रिकोणमिति)",
    icon: "triangle",
  },
  {
    id: "Height Distance",
    label: "22. Height & Distance (ऊंचाई और दूरी)",
    icon: "mountain",
  },
  { id: "Geometry", label: "23. Geometry (ज्यामिति)", icon: "shapes" },
  { id: "Algebra", label: "24. Algebra (बीजगणित)", icon: "sigma" },
  {
    id: "Coordinate Geo",
    label: "25. Coordinate Geometry (निर्देशांक ज्यामिति)",
    icon: "grid",
  },
  {
    id: "DI",
    label: "26. Data Interpretation (आंकड़ा निर्वचन)",
    icon: "chart",
  },
  { id: "Statistics", label: "27. Statistics (सांख्यिकी)", icon: "chart" },
  { id: "Probability", label: "28. Probability (प्रायिकता)", icon: "shuffle" },
  {
    id: "Permutation",
    label: "29. Permutation & Combination (क्रमचय और संचय)",
    icon: "list",
  },
  {
    id: "Square Roots",
    label: "30. Sq. Root & Cube Root (वर्गमूल और घनमूल)",
    icon: "box",
  },
  {
    id: "Ages",
    label: "31. Problems on Ages (आयु संबंधित प्रश्न)",
    icon: "user",
  },
  { id: "Races", label: "32. Races & Games (दौड़ और खेल)", icon: "trophy" },
];

const ENGLISH_TOPICS = [
  { id: "Noun", label: "1. Noun (संज्ञा)", icon: "type" },
  { id: "Pronoun", label: "2. Pronoun (सर्वनाम)", icon: "users" },
  { id: "Adjective", label: "3. Adjective (विशेषण)", icon: "star" },
  { id: "Verb", label: "4. Verb (क्रिया)", icon: "activity" },
  { id: "Adverb", label: "5. Adverb (क्रिया विशेषण)", icon: "trending" },
  { id: "Preposition", label: "6. Preposition (संबंध सूचक)", icon: "map" },
  { id: "Conjunction", label: "7. Conjunction (समुच्चय बोधक)", icon: "anchor" },
  { id: "Interjection", label: "8. Interjection (विस्मयादिबोधक)", icon: "zap" },
  { id: "Tenses", label: "9. Tenses (काल)", icon: "clock" },
  { id: "Articles", label: "10. Articles (A, An, The)", icon: "book" },
  { id: "SubjectVerb", label: "11. Subject-Verb Agreement", icon: "plus" },
  { id: "ActivePassive", label: "12. Active & Passive Voice", icon: "arrow" },
  { id: "Narration", label: "13. Direct & Indirect Speech", icon: "quote" },
  { id: "QuestionTags", label: "14. Question Tags", icon: "help" },
  { id: "Conditionals", label: "15. Conditional Sentences", icon: "shuffle" },
  { id: "Modals", label: "16. Modals", icon: "box" },
  { id: "NonFinite", label: "17. Non-Finite Verbs", icon: "layers" },
  { id: "Vocab", label: "18. Vocabulary (Syn/Ant)", icon: "openbook" },
  { id: "Idioms", label: "19. Idioms & Phrases", icon: "feather" },
  { id: "OneWord", label: "20. One Word Substitution", icon: "scroll" },
  { id: "Spelling", label: "21. Spelling Errors", icon: "spell" },
  { id: "ParaJumbles", label: "22. Para Jumbles (PQRS)", icon: "list" },
  { id: "ClozeTest", label: "23. Cloze Test", icon: "grid" },
  { id: "Comprehension", label: "24. Reading Comprehension", icon: "file" },
];

const HINDI_TOPICS = [
  {
    id: "Hindi Bhasha",
    label: "1. हिंदी भाषा का इतिहास (History of Hindi)",
    icon: "book",
  },
  { id: "Varnmala", label: "2. वर्णमाला (Alphabet)", icon: "type" },
  { id: "Vartani", label: "3. वर्तनी (Spelling)", icon: "spell" },
  { id: "Sandhi", label: "4. संधि (Sandhi)", icon: "anchor" },
  {
    id: "Upsarg Pratyay",
    label: "5. उपसर्ग और प्रत्यय (Prefix/Suffix)",
    icon: "layers",
  },
  { id: "Samas", label: "6. समास (Compound)", icon: "grid" },
  { id: "Shabd Bhed", label: "7. शब्द भेद (तत्सम/तद्भव)", icon: "list" },
  { id: "Sangya", label: "8. संज्ञा (Noun)", icon: "user" },
  { id: "Sarvnam", label: "9. सर्वनाम (Pronoun)", icon: "users" },
  { id: "Visheshan", label: "10. विशेषण (Adjective)", icon: "star" },
  { id: "Kriya", label: "11. क्रिया (Verb)", icon: "activity" },
  { id: "Kaal", label: "12. काल (Tense)", icon: "clock" },
  { id: "Vachya", label: "13. वाच्य (Voice)", icon: "msg" },
  { id: "Avyay", label: "14. अव्यय (Indeclinables)", icon: "hash" },
  {
    id: "Paryayvacchi",
    label: "15. पर्यायवाची शब्द (Synonyms)",
    icon: "layers",
  },
  { id: "Vilom", label: "16. विलोम शब्द (Antonyms)", icon: "arrow" },
  {
    id: "Anekarthi",
    label: "17. अनेकार्थी शब्द (Multiple Meanings)",
    icon: "shuffle",
  },
  {
    id: "One Word",
    label: "18. वाक्यांश के लिए एक शब्द (One Word)",
    icon: "scroll",
  },
  {
    id: "Idioms",
    label: "19. मुहावरे एवं लोकोक्तियाँ (Idioms)",
    icon: "quote",
  },
  {
    id: "Vakya Shuddhi",
    label: "20. वाक्य शुद्धि (Sentence Correction)",
    icon: "plus",
  },
  { id: "Rasa", label: "21. रस (Rasa)", icon: "heart" },
  { id: "Chhand", label: "22. छंद (Chhand)", icon: "music" },
  { id: "Alankar", label: "23. अलंकार (Alankar)", icon: "feather" },
  {
    id: "Hindi Sahitya",
    label: "24. हिंदी साहित्य (Literature)",
    icon: "openbook",
  },
  { id: "Gadyansh", label: "25. अपठित गद्यांश (Comprehension)", icon: "file" },
];

// --- API FUNCTION ---
const generateAIQuestions = async (config) => {
  const apiKey = ""; // Set by environment
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

  const prompt = `
    You are an expert exam setter for Indian Competitive Exams (SSC CGL, Railway, Banking).
    Generate ${config.count} multiple-choice questions.
    Subject: ${config.subject}
    Topic: ${config.topic}
    Language: ${config.language}
    Format: JSON Array of objects: [{ "question": "...", "options": ["A", "B", "C", "D"], "correctAnswer": 0 }]
  `;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json" }, // Added for more reliable JSON parsing
      }),
    });

    if (!response.ok) throw new Error("AI Fail");

    const data = await response.json();
    let text = data.candidates?.[0]?.content?.parts?.[0]?.text || "[]";
    // Usually no longer needed with responseMimeType but kept for safety
    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();
    return JSON.parse(text);
  } catch (error) {
    console.error(error);
    return [];
  }
};

// --- MAIN APP COMPONENT ---
export default function App() {
  const [gameState, setGameState] = useState("menu");
  const [activeSubject, setActiveSubject] = useState(null);
  const [activeSubCategory, setActiveSubCategory] = useState(null);
  const [testHistory, setTestHistory] = useState([]); // Stores past test results

  const [quizConfig, setQuizConfig] = useState({
    topic: "",
    subject: "",
    language: "English",
    difficulty: "Medium",
    count: 25,
    timer: true,
  });

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeTaken, setTimeTaken] = useState(0);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const timerRef = useRef(null);

  // --- Load History on Mount ---
  useEffect(() => {
    const saved = localStorage.getItem("examPrepHistory");
    if (saved) setTestHistory(JSON.parse(saved));
  }, []);

  // --- SAFE ICON RENDERER ---
  const getIcon = (name, size = 20) => {
    switch (name) {
      case "scroll":
        return <ScrollText size={size} />;
      case "shield":
        return <Shield size={size} />;
      case "flag":
        return <Flag size={size} />;
      case "globe":
        return <Globe size={size} />;
      case "map":
        return <Map size={size} />;
      case "droplets":
        return <Activity size={size} />;
      case "mountain":
        return <Mountain size={size} />;
      case "sun":
        return <Sunset size={size} />;
      case "sprout":
        return <Sprout size={size} />;
      case "cloud":
        return <Languages size={size} />;
      case "book":
        return <Book size={size} />;
      case "landmark":
        return <Landmark size={size} />;
      case "scale":
        return <Scale size={size} />;
      case "user":
        return <Users size={size} />;
      case "coins":
        return <Coins size={size} />;
      case "file":
        return <FileText size={size} />;
      case "chart":
        return <BarChart3 size={size} />;
      case "trending":
        return <TrendingUp size={size} />;
      case "list":
        return <ListOrdered size={size} />;
      case "ruler":
        return <Ruler size={size} />;
      case "lightbulb":
        return <Lightbulb size={size} />;
      case "activity":
        return <Activity size={size} />;
      case "zap":
        return <Zap size={size} />;
      case "atom":
        return <Atom size={size} />;
      case "flask":
        return <FlaskConical size={size} />;
      case "layers":
        return <Layers size={size} />;
      case "grid":
        return <Grid size={size} />;
      case "dna":
        return <Dna size={size} />;
      case "microscope":
        return <Microscope size={size} />;
      case "heart":
        return <Heart size={size} />;
      case "plus":
        return <CheckCircle size={size} />;
      case "flower":
        return <Circle size={size} />;
      case "tree":
        return <Sprout size={size} />;
      case "openbook":
        return <BookOpen size={size} />;
      case "trophy":
        return <Trophy size={size} />;
      case "music":
        return <Music size={size} />;
      case "building":
        return <Building size={size} />;
      case "star":
        return <Star size={size} />;
      case "arrow":
        return <ArrowRight size={size} />;
      case "binary":
        return <Binary size={size} />;
      case "users":
        return <Users size={size} />;
      case "hash":
        return <Hash size={size} />;
      case "percent":
        return <Percent size={size} />;
      case "clock":
        return <Clock size={size} />;
      case "pen":
        return <PenTool size={size} />;
      case "quote":
        return <Quote size={size} />;
      case "calc":
        return <Calculator size={size} />;
      case "lang":
        return <Languages size={size} />;
      case "newspaper":
        return <Newspaper size={size} />;
      case "library":
        return <Library size={size} />;
      case "brain":
        return <Brain size={size} />;
      case "beaker":
        return <Beaker size={size} />;
      case "crown":
        return <Trophy size={size} />;
      case "diamond":
        return <Shapes size={size} />;
      case "anchor":
        return <Anchor size={size} />;
      case "feather":
        return <Feather size={size} />;
      case "flame":
        return <Zap size={size} />;
      case "swords":
        return <Shield size={size} />;
      case "trendingDown":
        return <TrendingUp size={size} />;
      case "scissors":
        return <Scissors size={size} />;
      case "compass":
        return <Compass size={size} />;
      case "monitor":
        return <Monitor size={size} />;
      case "radio":
        return <Radio size={size} />;
      case "spell":
        return <SpellCheck size={size} />;
      case "search":
        return <Search size={size} />;
      case "triangle":
        return <Triangle size={size} />;
      case "divide":
        return <Divide size={size} />;
      case "shapes":
        return <Shapes size={size} />;
      case "gavel":
        return <Gavel size={size} />;
      case "circle":
        return <Circle size={size} />;
      case "box":
        return <Box size={size} />;
      case "thermometer":
        return <Thermometer size={size} />;
      case "type":
        return <Type size={size} />;
      case "help":
        return <HelpCircle size={size} />;
      case "msg":
        return <MessageSquare size={size} />;
      case "shuffle":
        return <Shuffle size={size} />;
      case "cylinder":
        return <Cylinder size={size} />;
      case "sigma":
        return <Sigma size={size} />;
      default:
        return <Circle size={size} />;
    }
  };

  // HANDLERS
  const handleSubjectSelect = (subject) => {
    setActiveSubject(subject);
    if (subject === "History" || subject === "Geography") {
      setGameState("chapter_menu");
      setActiveSubCategory(null);
    } else {
      setGameState("chapter_menu");
    }
  };

  const handleSubCategorySelect = (subId) => {
    setActiveSubCategory(subId);
    setGameState("chapter_menu");
  };

  const handleChapterSelect = (topicId, topicLabel) => {
    setQuizConfig((prev) => ({
      ...prev,
      topic: topicLabel,
      subject: activeSubject,
    }));
    setGameState("config");
  };

  const handleReattempt = (historyItem) => {
    setQuizConfig({
      topic: historyItem.topic,
      subject: historyItem.subject,
      language: "Re-attempt", // Just a label
      difficulty: "Re-attempt",
      count: historyItem.questions.length,
      timer: false, // Default to no timer for reattempt, user can change logic if needed
    });

    setQuestions(historyItem.questions);
    setScore(0);
    setCurrentIndex(0);
    setAnswers({});
    setTimeTaken(0);
    setTimeLeft(0); // Or set a timer if you want
    setGameState("playing");
  };

  const deleteHistoryItem = (index, e) => {
    e.stopPropagation();
    const updated = testHistory.filter((_, i) => i !== index);
    setTestHistory(updated);
    localStorage.setItem("examPrepHistory", JSON.stringify(updated));
  };

  const startQuizGeneration = async () => {
    setGameState("loading");
    const generated = await generateAIQuestions(quizConfig);

    if (!generated || generated.length === 0) {
      // Fallback questions if AI fails
      setQuestions([
        {
          question:
            "AI Service unavailable. Sample Question: Capital of India?",
          options: ["Delhi", "Mumbai", "Kolkata", "Chennai"],
          correctAnswer: 0,
        },
      ]);
    } else {
      setQuestions(generated);
    }

    setScore(0);
    setCurrentIndex(0);
    setAnswers({});
    setTimeTaken(0);

    if (quizConfig.timer) {
      setTimeLeft(quizConfig.count * 12);
    } else {
      setTimeLeft(0);
    }

    setGameState("playing");
  };

  useEffect(() => {
    if (gameState === "playing" && quizConfig.timer && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            finishQuiz();
            return 0;
          }
          return prev - 1;
        });
        setTimeTaken((prev) => prev + 1);
      }, 1000);
    } else if (gameState === "playing" && !quizConfig.timer) {
      timerRef.current = setInterval(() => {
        setTimeTaken((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [gameState, timeLeft, quizConfig.timer]);

  const handleOptionClick = (idx) => {
    if (answers[currentIndex] !== undefined) return;
    const isCorrect = idx === questions[currentIndex].correctAnswer;
    setAnswers((prev) => ({ ...prev, [currentIndex]: idx }));
    if (isCorrect) setScore((prev) => prev + 1);
  };

  const finishQuiz = () => {
    clearInterval(timerRef.current);

    // Save to History
    const newResult = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      subject: quizConfig.subject,
      topic: quizConfig.topic,
      score: score,
      total: questions.length,
      accuracy: Math.round((score / questions.length) * 100),
      timeTaken: timeTaken,
      questions: questions, // Save questions for re-attempt
    };

    const updatedHistory = [newResult, ...testHistory];
    setTestHistory(updatedHistory);
    localStorage.setItem("examPrepHistory", JSON.stringify(updatedHistory));

    setGameState("result");
  };

  // --- RENDERERS ---

  const renderMainMenu = () => (
    <div className="min-h-screen bg-slate-50 p-6 font-sans flex flex-col items-center">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border-t-8 border-indigo-600">
        <div className="p-8 text-center">
          <div className="bg-indigo-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Bot size={40} className="text-indigo-600" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            ExamPrep AI
          </h1>
          <p className="text-slate-500 mb-8">AI-Powered Mock Tests</p>

          <div className="grid grid-cols-2 gap-4">
            {[
              {
                id: "History",
                icon: "scroll",
                color: "bg-amber-100 text-amber-700",
              },
              {
                id: "Geography",
                icon: "globe",
                color: "bg-emerald-100 text-emerald-700",
              },
              {
                id: "Polity",
                icon: "gavel",
                color: "bg-blue-100 text-blue-700",
              },
              {
                id: "Economics",
                icon: "trending",
                color: "bg-purple-100 text-purple-700",
              },
              {
                id: "Physics",
                icon: "atom",
                color: "bg-cyan-100 text-cyan-700",
              },
              {
                id: "Chemistry",
                icon: "flask",
                color: "bg-rose-100 text-rose-700",
              },
              {
                id: "Biology",
                icon: "dna",
                color: "bg-lime-100 text-lime-700",
              },
              {
                id: "Reasoning",
                icon: "brain",
                color: "bg-fuchsia-100 text-fuchsia-700",
              },
              {
                id: "Maths",
                icon: "calc",
                color: "bg-indigo-100 text-indigo-700",
              },
              {
                id: "English",
                icon: "lang",
                color: "bg-pink-100 text-pink-700",
              },
              {
                id: "Hindi",
                icon: "openbook",
                color: "bg-orange-100 text-orange-700",
              },
              {
                id: "Current Affairs",
                icon: "newspaper",
                color: "bg-red-100 text-red-700",
              },
              {
                id: "Static GK",
                icon: "library",
                color: "bg-teal-100 text-teal-700",
              },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => handleSubjectSelect(item.id)}
                className={`${item.color} p-4 rounded-xl hover:opacity-80 transition flex flex-col items-center gap-2 font-bold shadow-sm text-sm`}
              >
                {getIcon(item.icon, 24)}
                {item.id}
              </button>
            ))}

            {/* History Button */}
            <button
              onClick={() => setGameState("history")}
              className="col-span-2 bg-slate-800 text-white p-4 rounded-xl hover:opacity-90 transition flex items-center justify-center gap-2 font-bold shadow-lg"
            >
              <History size={20} /> Test History
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderHistory = () => (
    <div className="min-h-screen bg-slate-50 p-4 flex flex-col items-center">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 h-[85vh] flex flex-col">
        <div className="flex items-center justify-between mb-6 shrink-0">
          <div className="flex items-center">
            <button
              onClick={() => setGameState("menu")}
              className="p-2 hover:bg-slate-100 rounded-full mr-2"
            >
              <ChevronLeft />
            </button>
            <h2 className="text-xl font-bold">Your History</h2>
          </div>
          {testHistory.length > 0 && (
            <button
              onClick={() => {
                if (confirm("Clear all history?")) {
                  setTestHistory([]);
                  localStorage.removeItem("examPrepHistory");
                }
              }}
              className="text-red-500 hover:bg-red-50 p-2 rounded-lg"
            >
              <Trash2 size={20} />
            </button>
          )}
        </div>

        <div className="overflow-y-auto space-y-4 pr-1 flex-1">
          {testHistory.length === 0 ? (
            <div className="text-center text-slate-400 mt-20 flex flex-col items-center">
              <History size={48} className="mb-4 opacity-20" />
              <p>No tests taken yet.</p>
            </div>
          ) : (
            testHistory.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm hover:shadow-md transition"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-slate-800 text-sm">
                      {item.topic}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {item.subject} • {item.date}
                    </p>
                  </div>
                  <div
                    className={`px-2 py-1 rounded text-xs font-bold ${
                      item.accuracy >= 70
                        ? "bg-green-100 text-green-700"
                        : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {item.score}/{item.total}
                  </div>
                </div>
                <div className="flex justify-between items-center pt-3 border-t border-slate-50">
                  <span className="text-xs text-slate-400">
                    Time: {Math.floor(item.timeTaken / 60)}m{" "}
                    {item.timeTaken % 60}s
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={(e) => deleteHistoryItem(idx, e)}
                      className="p-2 hover:bg-red-50 text-red-400 rounded-full transition"
                    >
                      <Trash2 size={16} />
                    </button>
                    <button
                      onClick={() => handleReattempt(item)}
                      className="flex items-center gap-1 px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-lg text-xs font-bold hover:bg-indigo-100 transition"
                    >
                      <Repeat size={14} /> Re-attempt
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );

  const renderSubMenu = () => {
    let subList = [];
    if (activeSubject === "History") subList = HISTORY_SUBTOPICS;
    else if (activeSubject === "Geography") subList = GEOGRAPHY_SUBTOPICS;

    return (
      <div className="min-h-screen bg-slate-50 p-4 flex flex-col items-center">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center mb-6">
            <button
              onClick={() => setGameState("menu")}
              className="p-2 hover:bg-slate-100 rounded-full mr-2"
            >
              <ChevronLeft />
            </button>
            <h2 className="text-xl font-bold">{activeSubject}</h2>
          </div>
          <div className="space-y-4">
            {subList.map((sub) => (
              <button
                key={sub.id}
                onClick={() => handleSubCategorySelect(sub.id)}
                className="w-full p-6 bg-indigo-50 rounded-2xl flex flex-col items-center gap-3 hover:bg-indigo-100 transition border border-indigo-100"
              >
                <div className="bg-white p-3 rounded-full text-indigo-600 shadow-sm">
                  {getIcon(sub.icon, 24)}
                </div>
                <span className="font-bold text-indigo-900">{sub.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderChapterMenu = () => {
    let topics = [];
    let title = activeSubject;
    let showSubMenu = false;

    if (activeSubject === "History") {
      if (!activeSubCategory) return renderSubMenu();
      topics = HISTORY_CHAPTERS[activeSubCategory] || [];
      title = activeSubCategory;
      showSubMenu = true;
    } else if (activeSubject === "Geography") {
      if (!activeSubCategory) return renderSubMenu();
      topics = GEOGRAPHY_CHAPTERS[activeSubCategory] || [];
      title = activeSubCategory;
      showSubMenu = true;
    } else if (activeSubject === "Reasoning") topics = REASONING_TOPICS;
    else if (activeSubject === "Maths") topics = MATHS_TOPICS;
    else if (activeSubject === "English") topics = ENGLISH_TOPICS;
    else if (activeSubject === "Hindi") topics = HINDI_TOPICS;
    else {
      topics = GK_SYLLABUS[activeSubject] || [];
    }

    return (
      <div className="min-h-screen bg-slate-50 p-4 flex flex-col items-center">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 h-[85vh] flex flex-col">
          <div className="flex items-center mb-4 shrink-0">
            <button
              onClick={() => {
                if (showSubMenu) {
                  setActiveSubCategory(null);
                  setGameState("chapter_menu");
                } else {
                  setGameState("menu");
                }
              }}
              className="p-2 hover:bg-slate-100 rounded-full mr-2"
            >
              <ChevronLeft />
            </button>
            <h2 className="text-xl font-bold truncate">{title}</h2>
          </div>
          <div className="overflow-y-auto grid grid-cols-1 gap-3 pr-1">
            {topics.map((t) => (
              <button
                key={t.id}
                onClick={() => handleChapterSelect(t.id, t.label)}
                className="w-full text-left p-4 rounded-xl border border-slate-100 hover:bg-indigo-50 hover:border-indigo-200 transition flex items-center gap-3 group"
              >
                <div className="bg-slate-100 p-2 rounded-lg group-hover:bg-white text-indigo-600">
                  {getIcon(t.icon, 20)}
                </div>
                <span className="font-medium text-slate-700 text-sm">
                  {t.label}
                </span>
              </button>
            ))}
            {(!topics || topics.length === 0) && (
              <div className="text-center text-slate-400 mt-10">
                No chapters found.
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderConfigScreen = () => (
    <div className="min-h-screen bg-slate-50 p-6 flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">
        <button
          onClick={() => setGameState("chapter_menu")}
          className="mb-6 text-slate-400 hover:text-slate-600 flex items-center gap-1"
        >
          <ChevronLeft size={18} /> Back
        </button>

        <h2 className="text-2xl font-bold text-slate-800 mb-1">
          Configure Test
        </h2>
        <p className="text-sm text-slate-500 mb-8">{quizConfig.topic}</p>

        <div className="space-y-6">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-400 mb-2 tracking-wide">
              Language
            </label>
            <div className="grid grid-cols-2 gap-2">
              {["English", "Hindi"].map((lang) => (
                <button
                  key={lang}
                  onClick={() =>
                    setQuizConfig({ ...quizConfig, language: lang })
                  }
                  className={`py-3 rounded-xl font-semibold text-sm border-2 transition ${
                    quizConfig.language === lang
                      ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                      : "border-slate-100 text-slate-600"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-400 mb-2 tracking-wide">
              Difficulty
            </label>
            <div className="grid grid-cols-3 gap-2">
              {["Easy", "Medium", "Hard"].map((diff) => (
                <button
                  key={diff}
                  onClick={() =>
                    setQuizConfig({ ...quizConfig, difficulty: diff })
                  }
                  className={`py-3 rounded-xl font-semibold text-sm border-2 transition ${
                    quizConfig.difficulty === diff
                      ? "border-purple-600 bg-purple-50 text-purple-700"
                      : "border-slate-100 text-slate-600"
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-400 mb-2 tracking-wide">
              Number of Questions
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[25, 50, 75, 100].map((num) => (
                <button
                  key={num}
                  onClick={() => setQuizConfig({ ...quizConfig, count: num })}
                  className={`py-3 rounded-xl font-semibold text-sm border-2 transition ${
                    quizConfig.count === num
                      ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                      : "border-slate-100 text-slate-600"
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-400 mb-2 tracking-wide">
              Timer Mode
            </label>
            <button
              onClick={() =>
                setQuizConfig({ ...quizConfig, timer: !quizConfig.timer })
              }
              className={`w-full py-4 rounded-xl flex items-center justify-between px-6 border-2 transition ${
                quizConfig.timer
                  ? "border-orange-500 bg-orange-50 text-orange-800"
                  : "border-slate-200 text-slate-500"
              }`}
            >
              <span className="font-semibold flex items-center gap-2">
                <Timer size={20} />{" "}
                {quizConfig.timer
                  ? "Time Limit Enabled"
                  : "No Timer (Practice)"}
              </span>
              {quizConfig.timer && (
                <span className="text-xs font-bold bg-orange-200 px-2 py-1 rounded">
                  {quizConfig.count * 0.2} Mins
                </span>
              )}
            </button>
          </div>

          <button
            onClick={startQuizGeneration}
            className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition flex items-center justify-center gap-2 mt-4"
          >
            <PlayCircle /> Start Test
          </button>
        </div>
      </div>
    </div>
  );

  const renderLoading = () => (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-8 text-center">
      <Loader2 size={64} className="text-indigo-600 animate-spin mb-6" />
      <h2 className="text-2xl font-bold text-slate-800 mb-2">
        Generating Questions...
      </h2>
      <p className="text-slate-500 max-w-xs">
        Our AI is crafting unique questions based on your preferences. This
        might take a few seconds.
      </p>
      <div className="mt-8 flex gap-2 text-xs font-mono text-slate-400">
        <span>{quizConfig.subject}</span> • <span>{quizConfig.topic}</span>
      </div>
    </div>
  );

  const renderQuiz = () => {
    const q = questions[currentIndex];
    if (!q) return null;

    const isLast = currentIndex === questions.length - 1;
    const isAns = answers[currentIndex] !== undefined;
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;

    return (
      <div className="min-h-screen bg-slate-100 flex flex-col max-w-lg mx-auto shadow-2xl">
        <div className="bg-indigo-700 text-white p-6 pb-12 rounded-b-3xl">
          <div className="flex justify-between items-center mb-6">
            <button
              onClick={() => setShowExitConfirm(true)}
              className="text-indigo-200 hover:text-white"
            >
              <XCircle />
            </button>
            {quizConfig.timer && (
              <div
                className={`flex items-center gap-2 font-mono font-bold px-3 py-1 rounded-full ${
                  timeLeft < 60 ? "bg-red-500" : "bg-indigo-800"
                }`}
              >
                <Clock size={16} /> {mins}:{secs < 10 ? `0${secs}` : secs}
              </div>
            )}
          </div>
          <div className="flex justify-between items-end">
            <div>
              <p className="text-indigo-300 text-xs font-bold uppercase tracking-widest mb-1">
                Question {currentIndex + 1} of {questions.length}
              </p>
              <div className="w-32 h-1 bg-indigo-800 rounded-full mt-2">
                <div
                  className="h-full bg-indigo-400 rounded-full transition-all"
                  style={{
                    width: `${((currentIndex + 1) / questions.length) * 100}%`,
                  }}
                ></div>
              </div>
            </div>
            <span className="text-2xl font-bold">{score}</span>
          </div>
        </div>

        <div className="flex-1 px-6 -mt-6 pb-6 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-4 min-h-[150px] flex items-center">
            <p className="text-lg font-medium text-slate-800 leading-relaxed">
              {q.question}
            </p>
          </div>

          <div className="space-y-3">
            {q.options.map((opt, idx) => {
              let style =
                "bg-white border-slate-200 text-slate-700 hover:bg-indigo-50 hover:border-indigo-300";
              if (isAns) {
                if (idx === q.correctAnswer)
                  style = "bg-green-100 border-green-500 text-green-800";
                else if (idx === answers[currentIndex])
                  style = "bg-red-100 border-red-500 text-red-800";
                else
                  style =
                    "bg-slate-50 border-transparent text-slate-400 opacity-50";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionClick(idx)}
                  disabled={isAns}
                  className={`w-full p-4 text-left rounded-xl border-2 transition-all font-medium flex justify-between items-center ${style}`}
                >
                  <span>{opt}</span>
                  {isAns && idx === q.correctAnswer && (
                    <CheckCircle size={20} className="text-green-600" />
                  )}
                  {isAns &&
                    idx === answers[currentIndex] &&
                    idx !== q.correctAnswer && (
                      <XCircle size={20} className="text-red-600" />
                    )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-4 bg-white border-t border-slate-100">
          {isAns ? (
            <button
              onClick={() =>
                isLast ? finishQuiz() : setCurrentIndex((prev) => prev + 1)
              }
              className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition flex justify-center items-center gap-2"
            >
              {isLast ? "Finish Test" : "Next Question"}{" "}
              <ArrowRight size={20} />
            </button>
          ) : (
            <div className="text-center text-slate-400 text-sm py-3 font-medium italic">
              Select an option to proceed
            </div>
          )}
        </div>

        {showExitConfirm && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-6 z-50">
            <div className="bg-white p-6 rounded-2xl w-full max-w-sm text-center">
              <h3 className="text-xl font-bold text-slate-800 mb-2">
                Quit Quiz?
              </h3>
              <p className="text-slate-500 mb-6">Your progress will be lost.</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowExitConfirm(false)}
                  className="flex-1 py-3 bg-slate-100 text-slate-700 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowExitConfirm(false);
                    setGameState("menu");
                  }}
                  className="flex-1 py-3 bg-red-500 text-white rounded-xl font-semibold"
                >
                  Quit
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderResult = () => {
    const total = questions.length;
    const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;
    const timeSpentMins = Math.floor(timeTaken / 60);
    const timeSpentSecs = timeTaken % 60;

    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden">
          <div
            className={`p-8 text-center text-white ${
              accuracy >= 70
                ? "bg-green-600"
                : accuracy >= 40
                ? "bg-blue-600"
                : "bg-red-500"
            }`}
          >
            <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <Trophy size={40} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-1">
              {accuracy >= 70 ? "Excellent!" : "Keep Improving!"}
            </h2>
            <p className="opacity-90 text-sm">
              You scored {score} out of {total}
            </p>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 bg-slate-50 rounded-2xl text-center border border-slate-100">
                <p className="text-xs uppercase font-bold text-slate-400 mb-1">
                  Accuracy
                </p>
                <p className="text-2xl font-bold text-slate-800">{accuracy}%</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl text-center border border-slate-100">
                <p className="text-xs uppercase font-bold text-slate-400 mb-1">
                  Time Taken
                </p>
                <p className="text-2xl font-bold text-slate-800">
                  {timeSpentMins}m {timeSpentSecs}s
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm text-slate-600 border-b border-slate-100 pb-2">
                <span>Total Questions</span>
                <span className="font-bold">{total}</span>
              </div>
              <div className="flex justify-between text-sm text-green-600 border-b border-slate-100 pb-2">
                <span>Correct</span>
                <span className="font-bold">{score}</span>
              </div>
              <div className="flex justify-between text-sm text-red-500 border-b border-slate-100 pb-2">
                <span>Wrong</span>
                <span className="font-bold">
                  {Object.keys(answers).length - score}
                </span>
              </div>
              <div className="flex justify-between text-sm text-slate-400 pb-2">
                <span>Skipped</span>
                <span className="font-bold">
                  {total - Object.keys(answers).length}
                </span>
              </div>
            </div>

            <button
              onClick={() => setGameState("menu")}
              className="w-full mt-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition flex justify-center items-center gap-2"
            >
              <RotateCcw size={18} /> Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <ErrorBoundary>
      {gameState === "menu" && renderMainMenu()}
      {(gameState === "chapter_menu" || gameState === "sub_menu") &&
        renderChapterMenu()}
      {gameState === "history" && renderHistory()}
      {gameState === "config" && renderConfigScreen()}
      {gameState === "loading" && renderLoading()}
      {gameState === "playing" && renderQuiz()}
      {gameState === "result" && renderResult()}
    </ErrorBoundary>
  );
}
