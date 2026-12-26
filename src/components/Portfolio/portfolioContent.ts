import type { ImageDescription as PortfolioImageDescription } from '@/types'

export type { PortfolioImageDescription }

export interface PortfolioStory {
  id: string
  eyebrow: string
  heading: string
  text: string
  italicPhrases?: string[]
  backgroundImage: string
  backgroundPosition?: string
  imageDescription: PortfolioImageDescription
}

export interface PortfolioSignatureWine {
  eyebrow: string
  heading: string
  text: string
  backgroundImage: string
  backgroundPosition?: string
  bottleImage?: string
  bottleAlt?: string
  italicPhrases?: string[]
  imageDescription: PortfolioImageDescription
}

export interface PortfolioProducer {
  id: string
  name: string
  headingHref: string
  region: string
  introduction: string
  backgroundImage: string
  backgroundPosition?: string
  imageDescription: PortfolioImageDescription
  stories: PortfolioStory[]
  signatureWine: PortfolioSignatureWine
}

export const portfolioCopy = {
  heroEyebrow: 'Estates & Origins',
  heroTitle: 'Wines shaped by place and people',
  heroDescription:
    'We partner directly with historic family estates and independent growers, immersing ourselves in the landscapes, native varieties, and cellar traditions behind every bottle. The profiles below examine the origins and character of the producers we represent to international hospitality and the specialist trade.',
  artworkDescription: {
    subject: 'The Bacchanal of the Andrians',
    location: 'Titian',
    region: 'Museo del Prado',
  } satisfies PortfolioImageDescription,
  contactTitle: 'A conversation about wine',
  contactDescription: 'Whether you make wine or choose and serve it, we welcome a conversation.',
  contactLink: 'Get in touch',
  approachLink: 'Our Approach',
}

// Each producer has an identity panel, flexible story panels, and a signature-wine panel.
export const portfolioProducers: PortfolioProducer[] = [
  {
    id: 'contini',
    name: 'Contini 1898',
    headingHref: 'https://vinicontini.com/?lang=en',
    region: 'Sinis · Sardinia',
    introduction:
      'Founded in Cabras in 1898 by Salvatore Contini and his wife Anna Maria Dessì, Contini 1898 is Sardinia’s oldest winery. Rooted in the Sinis peninsula, the family estate preserves its historic barrel cellar while bringing generations of Vernaccia tradition to a broad and evolving range of Sardinian wines.',
    backgroundImage: '/assets/images/portfolio/producers/contini/cantinacontini.webp',
    imageDescription: {
      subject: 'Historic Contini barrel cellar',
      location: 'Cabras',
      region: 'Oristano, Sardinia',
    },
    stories: [
      {
        id: 'sinis-terroir',
        eyebrow: 'Terroir & Coast',
        heading: 'Vernaccia from the Sinis',
        text: 'In the Lower Tirso Valley, vineyards lie just a few metres above sea level. The Mediterranean brings warm winters, limited rainfall, and hot, windy summers; alluvial soils of clay and sand provide the setting for Vernaccia di Oristano.',
        backgroundImage: '/assets/images/portfolio/producers/contini/stories/vendemmiacontini.webp',
        imageDescription: {
          subject: 'Vineyard landscape in the Sinis',
          location: 'Sinis Peninsula',
          region: 'Oristano, Sardinia',
        },
      },
      {
        id: 'sardinian-traditions',
        eyebrow: 'Culture & Identity',
        heading: 'A wine culture shaped by place',
        text: 'Contini’s Pariglia Vermentino is presented alongside the Sartiglia, the historic equestrian celebration of Oristano. That connection between wine and local custom reflects a wider Sardinian portfolio, from Vermentino and Cannonau to the island’s distinctive Vernaccia.',
        italicPhrases: ['Pariglia Vermentino'],
        backgroundImage:
          '/assets/images/portfolio/producers/contini/stories/paesaggiopariglia.webp',
        imageDescription: {
          subject: 'Sartiglia celebration',
          location: 'Oristano',
          region: 'Sardinia',
        },
      },
    ],
    signatureWine: {
      eyebrow: 'Antico Gregori 1991',
      heading: 'Antico Gregori, shaped by time',
      text: 'Made only in exceptional vintages, the 1991 Antico Gregori is a 100% Vernaccia Riserva from the Lower Tirso Valley. After around 33 years of oxidative refinement, it was finished with small quantities of very old Vernaccia, including wine dating to 1975—a singular expression of Contini’s historic cellar and Sardinian wine culture.',
      backgroundImage: '/assets/images/portfolio/producers/contini/stories/flor.webp',
      imageDescription: {
        subject: 'Flor yeast on ageing wine',
        location: 'Contini historic barrel cellar',
        region: 'Oristano, Sardinia',
      },
      bottleImage: '/assets/images/portfolio/producers/contini/stories/anticogregori.png',
      bottleAlt: 'Antico Gregori 1991 Vernaccia di Oristano DOC Riserva bottle',
      italicPhrases: ['Antico Gregori'],
    },
  },
  {
    id: 'col-sandago',
    name: 'Col Sandago',
    headingHref: 'https://colsandago.it/en/',
    region: 'Conegliano Valdobbiadene · Veneto',
    introduction:
      'Set on the wooded slopes of Col Sandago hill in Susegana, Col Sandago has developed from a local 1960s winery into a quality-driven expression of the Conegliano Valdobbiadene DOCG. Acquired by businessman and artist Martino Zanetti in the 1990s, the estate combines a close relationship with the land, exacting cellar work, and a distinctly expressive approach to Veneto wine.',
    backgroundImage: '/assets/images/portfolio/producers/colsandago/cantinacolsandago.webp',
    imageDescription: {
      subject: 'The Col Sandago winery',
      location: 'Susegana',
      region: 'Treviso, Veneto',
    },
    stories: [
      {
        id: 'conegliano-valdobbiadene',
        eyebrow: 'Terroir & Microclimate',
        heading: 'A hillside shaped by tradition',
        text: 'In the UNESCO-listed Prosecco Hills, Col Sandago’s vineyards face the Treviso Pre-Alps and benefit from bright exposure, elevation, and the moderating influence of a carefully balanced microclimate. Clay soils rich in iron and minerals support a landscape whose viticultural traditions reach back centuries.',
        backgroundImage: '/assets/images/portfolio/producers/colsandago/stories/casebianche.webp',
        imageDescription: {
          subject: 'The vineyard hill and local buildings',
          location: 'Susegana',
          region: 'Conegliano Valdobbiadene, Veneto',
        },
      },
      {
        id: 'wildbacher',
        eyebrow: 'A Rare Indigenous Story',
        heading: 'The character of Wildbacher',
        text: 'Wildbacher arrived from western Styria in the nineteenth century and found only a single Italian home: Susegana. Once displaced by the rise of fine whites and Prosecco, the variety was championed by Martino Zanetti and restored to the hill, where 3.5 hectares now produce a uniquely vibrant range of still and sparkling wines.',
        backgroundImage: '/assets/images/portfolio/producers/colsandago/stories/wildbacher.webp',
        imageDescription: {
          subject: 'Wildbacher wine bottle and tasting glasses',
          location: 'Col Sandago',
          region: 'Susegana, Veneto',
        },
      },
    ],
    signatureWine: {
      eyebrow: 'Wildbacher IGT',
      heading: 'Wildbacher, reimagined',
      text: 'Wildbacher’s naturally restless character becomes more generous in the mild hills of Col Sandago. Tended by hand and developed through patient élevage, it appears in expressive forms—from Metodo Classico and fresh Brut Rosé to the time-led, oak-aged IGT and the concentrated Dagoberthus.',
      backgroundImage: '/assets/images/portfolio/producers/colsandago/stories/vines.webp',
      imageDescription: {
        subject: 'Col Sandago vineyard landscape',
        location: 'Susegana',
        region: 'Conegliano Valdobbiadene, Veneto',
      },
      bottleImage: '/assets/images/portfolio/producers/colsandago/stories/wildbacherbottle.png',
      bottleAlt: 'Wildbacher IGT bottle',
      italicPhrases: ['Dagoberthus'],
    },
  },
  {
    id: 'montevetrano',
    name: 'Montevetrano',
    headingHref: 'https://www.montevetrano.it/en/',
    region: 'Monti Picentini · Campania',
    introduction:
      'Set among the hills of San Cipriano Picentino, Montevetrano is a 26-hectare estate with vineyards within the Monti Picentini Regional Park. Silvia Imparato and a close-knit group of friends began the winery’s story in 1983, bringing an experimental spirit to a historic landscape shaped by an ancient castle.',
    backgroundImage: '/assets/images/portfolio/producers/montevetrano/cellar.webp',
    imageDescription: {
      subject: 'Montevetrano barrel cellar',
      location: 'San Cipriano Picentino',
      region: 'Salerno, Campania',
    },
    stories: [
      {
        id: 'monti-picentini',
        eyebrow: 'Terroir & Landscape',
        heading: 'A hillside within the park',
        text: 'The estate’s vineyards sit on a hill around 100 metres above sea level, inside the Monti Picentini Regional Park. Oaks, chestnuts, hazelnuts, citrus and olive trees surround the vines, which grow beside the remains of an ancient medieval castle and the historic estate.',
        backgroundImage: '/assets/images/portfolio/producers/montevetrano/stories/vineyards.webp',
        imageDescription: {
          subject: 'Vineyards on the estate hillside',
          location: 'San Cipriano Picentino',
          region: 'Monti Picentini, Campania',
        },
      },
      {
        id: 'first-vintage',
        eyebrow: 'A Story of Experimentation',
        heading: 'The first vintage of Montevetrano',
        text: 'The project began in 1983 with Silvia Imparato, winemaker Riccardo Cotarella and friends united by a love of wine and experimentation. Six years later came the first bottles of Montevetrano: a blend of 90% Cabernet Sauvignon and 10% Aglianico, named for the castle on the estate.',
        backgroundImage:
          '/assets/images/portfolio/producers/montevetrano/stories/montevetrano2018.webp',
        imageDescription: {
          subject: 'Montevetrano 2018 wine bottle',
          location: 'San Cipriano Picentino',
          region: 'San Cipriano Picentino, Campania',
        },
      },
    ],
    signatureWine: {
      eyebrow: 'Montevetrano',
      heading: 'Montevetrano, named for the castle',
      text: 'The estate’s namesake wine grew from a spirit of friendship and experimentation into Montevetrano’s defining expression. Its first vintage brought Cabernet Sauvignon and Aglianico together, connecting an international grape with the character of the surrounding Campanian landscape.',
      backgroundImage: '/assets/images/portfolio/producers/montevetrano/stories/vendemmia.webp',
      imageDescription: {
        subject: 'Harvested grapes',
        location: 'Montevetrano estate',
        region: 'San Cipriano Picentino, Campania',
      },
      bottleImage: '/assets/images/portfolio/producers/montevetrano/stories/montevetranobottle.png',
      bottleAlt: 'Montevetrano red wine bottle',
      italicPhrases: ['Montevetrano'],
    },
  },
  {
    id: 'mastroberardino',
    name: 'Mastroberardino',
    headingHref: 'https://mastroberardino.com',
    region: 'Irpinia · Campania',
    introduction:
      'Based in Atripalda since 1878, the Mastroberardino family has defined the wine identity of Irpinia across ten generations. Working in the rugged Apennine interior of Campania, the estate stands as the historical benchmark for southern Italy’s great age-worthy wines.',
    backgroundImage: '/assets/images/portfolio/producers/mastroberardino/estate.webp',
    imageDescription: {
      subject: 'Historic cellars',
      location: 'Atripalda',
      region: 'Avellino, Campania',
    },
    stories: [
      {
        id: 'irpinia',
        eyebrow: 'Terroir & Microclimates',
        heading: 'A landscape of distinct sites',
        text: 'Stretched across the high hills of Irpinia—from Tufo and Lapio to Montemarano and Mirabella Eclano—the estate’s vineyards rest on clay, limestone, and ancient Vesuvian volcanic ash. Sharp shifts in elevation and cool mountain nights slow ripening, giving each parcel a distinct, mineral-driven voice.',
        backgroundImage: '/assets/images/portfolio/producers/mastroberardino/stories/irpinia.webp',
        imageDescription: {
          subject: 'High-altitude vineyards',
          location: 'Radici Resort, Mirabella Eclano',
          region: 'Avellino, Campania',
        },
      },
      {
        id: 'native-varieties',
        eyebrow: 'Indigenous Heritage',
        heading: 'Guardians of native varieties',
        text: 'After World War II, Antonio Mastroberardino resisted the turn toward international grapes, rescuing Campania’s ancient varieties—Aglianico, Fiano, Greco, Falanghina, and Piedirosso—from near extinction. That devotion to living history even carried the family inside the archaeological walls of Pompeii to revive ancient Roman viticulture.',
        backgroundImage:
          '/assets/images/portfolio/producers/mastroberardino/stories/native-varieties.webp',
        imageDescription: {
          subject: 'Autumn vineyard and estate building',
          location: 'Radici Resort, Mirabella Eclano',
          region: 'Avellino, Campania',
        },
      },
    ],
    signatureWine: {
      eyebrow: 'Naturalis Historia Taurasi DOCG Riserva',
      heading: 'The soul of Aglianico and Taurasi',
      text: 'In Taurasi DOCG, 100% Aglianico achieves monumental depth and longevity. From the austere, high-altitude mountain elegance of Radici to the opulent, old-vine volcanic richness of Naturalis Historia, Mastroberardino’s flagship reds capture two distinct expressions of southern Italy’s noblest grape.',
      backgroundImage:
        '/assets/images/portfolio/producers/mastroberardino/stories/radiciresort.webp',
      imageDescription: {
        subject: 'Vineyard landscape',
        location: 'Radici Resort, Mirabella Eclano',
        region: 'Avellino, Campania',
      },
      bottleImage:
        '/assets/images/portfolio/producers/mastroberardino/stories/naturalishistoria.png',
      bottleAlt: 'Naturalis Historia Taurasi DOCG Riserva bottle',
      italicPhrases: ['Radici', 'Naturalis Historia'],
    },
  },
]
