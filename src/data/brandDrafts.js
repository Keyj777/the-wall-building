/**
 * Centralized draft manufacturer database across all 25 categories (§11).
 * Shared builders keep the bundle lean while providing full 4-language metadata,
 * multi-category membership (zero duplicates) and search indexing.
 * Draft records are NEVER emitted to sitemap.xml or standalone /brands/:slug pages.
 */

const C = {
  IT: { _k: "draft.country.IT", en: "Italy" },
  DE: { _k: "draft.country.DE", en: "Germany" },
  CH: { _k: "draft.country.CH", en: "Switzerland" },
  AT: { _k: "draft.country.AT", en: "Austria" },
  ES: { _k: "draft.country.ES", en: "Spain" },
  FR: { _k: "draft.country.FR", en: "France" },
  UK: { _k: "draft.country.UK", en: "United Kingdom" },
  US: { _k: "draft.country.US", en: "United States" },
  DK: { _k: "draft.country.DK", en: "Denmark" },
  BE: { _k: "draft.country.BE", en: "Belgium" },
  NL: { _k: "draft.country.NL", en: "Netherlands" },
  SE: { _k: "draft.country.SE", en: "Sweden" },
  NO: { _k: "draft.country.NO", en: "Norway" },
  JP: { _k: "draft.country.JP", en: "Japan" },
  KR: { _k: "draft.country.KR", en: "South Korea" },
  AE: { _k: "draft.country.AE", en: "UAE" },
  PT: { _k: "draft.country.PT", en: "Portugal" },
  CZ: { _k: "draft.country.CZ", en: "Czechia" },
  CA: { _k: "draft.country.CA", en: "Canada" },
  LU: { _k: "draft.country.LU", en: "Luxembourg" },
  PL: { _k: "draft.country.PL", en: "Poland" },
  IL: { _k: "draft.country.IL", en: "Israel" },
  NZ: { _k: "draft.country.NZ", en: "New Zealand" },
}

const d = (slug, name, countryKey, categories, spec, aliases = []) => {
  const c = C[countryKey]
  return {
    id: `draft-${slug}`,
    slug,
    name,
    aliases: [name, ...aliases],
    publicationStatus: 'draft',
    country: c,
    categories,
    category: categories[0],
    subcategories: { _k: `draft.${slug}.subcategories`, en: [spec.en] },
    productTypes: spec,
    cardMeta: { _k: `draft.${slug}.cardMeta`, en: `${c.en} · ${spec.en}` },
    seoTitle: null,
    seoDescription: null,
    heroImage: null,
    cardImage: null,
    gallery: [],
    faq: [],
    relatedBrands: [],
    relatedServices: ['procurement', 'interior-design'],
  }
}

export const draftBrands = [
  // 01. Премиальная мебель (Minotti is published)
  d('molteni-c', 'Molteni&C', 'IT', ['premium-furniture'], { _k: "draft.molteni-c.spec", en: "Architectural living & joinery systems" }, ['Molteni', 'Молтени']),
  d('poliform', 'Poliform', 'IT', ['premium-furniture', 'dressing-systems'], { _k: "draft.poliform.spec", en: "Architectural living, wardrobes & systems" }, ['Полиформ', 'بوليفورم']),
  d('bb-italia', 'B&B Italia', 'IT', ['premium-furniture'], { _k: "draft.bb-italia.spec", en: "Contemporary designer living furniture" }, ['BB Italia', 'Би энд Би']),
  d('flexform', 'Flexform', 'IT', ['premium-furniture'], { _k: "draft.flexform.spec", en: "Tailored Italian sofas & living" }, ['Флексформ']),
  d('cassina', 'Cassina', 'IT', ['premium-furniture'], { _k: "draft.cassina.spec", en: "Iconic modernist & living collections" }, ['Кассина']),
  d('giorgetti', 'Giorgetti', 'IT', ['premium-furniture'], { _k: "draft.giorgetti.spec", en: "Cabinetmaking & timber sculpture luxury" }, ['Джорджетти']),
  d('baxter', 'Baxter', 'IT', ['premium-furniture'], { _k: "draft.baxter.spec", en: "Hand-crafted leather & natural stone seating" }, ['Бакстер']),
  d('maxalto', 'Maxalto', 'IT', ['premium-furniture'], { _k: "draft.maxalto.spec", en: "Contemporary classic Italian residences" }, ['Максальто']),
  d('living-divani', 'Living Divani', 'IT', ['premium-furniture'], { _k: "draft.living-divani.spec", en: "Architectural minimalist upholstered systems" }, ['Ливинг Дивани']),
  d('porro', 'Porro', 'IT', ['premium-furniture', 'dressing-systems'], { _k: "draft.porro.spec", en: "Precision wooden tables, cabinets & wardrobes" }, ['Порро']),
  d('riva-1920', 'Riva 1920', 'IT', ['premium-furniture'], { _k: "draft.riva-1920.spec", en: "Solid timber dining tables & woodcraft" }, ['Рива 1920']),

  // 02. Кухни
  d('boffi', 'Boffi', 'IT', ['kitchens'], { _k: "draft.boffi.spec", en: "Architectural monolithic kitchen systems" }, ['Боффи', 'بوفي']),
  d('bulthaup', 'Bulthaup', 'DE', ['kitchens'], { _k: "draft.bulthaup.spec", en: "Architectural precision kitchen engineering" }, ['Бультхауп', 'بولتوب']),
  d('valcucine', 'Valcucine', 'IT', ['kitchens'], { _k: "draft.valcucine.spec", en: "Lightweight architectural glass & stone kitchens" }, ['Валькучине']),
  d('siematic', 'SieMatic', 'DE', ['kitchens'], { _k: "draft.siematic.spec", en: "German handleless & classic bespoke kitchens" }, ['Зиматик', 'سيماتيك']),
  d('poggenpohl', 'Poggenpohl', 'DE', ['kitchens'], { _k: "draft.poggenpohl.spec", en: "Bespoke architectural kitchen manufacturing" }, ['Поггенполь']),
  d('scavolini', 'Scavolini', 'IT', ['kitchens'], { _k: "draft.scavolini.spec", en: "Contemporary modular Italian kitchens" }, ['Скаволини']),
  d('arclinea', 'Arclinea', 'IT', ['kitchens'], { _k: "draft.arclinea.spec", en: "Gourmet stainless steel architectural kitchens" }, ['Арклинеа']),
  d('dada', 'Dada', 'IT', ['kitchens'], { _k: "draft.dada.spec", en: "Molteni Group architectural kitchens" }, ['Дада', 'Dada Engineered']),
  d('ernestomeda', 'Ernestomeda', 'IT', ['kitchens'], { _k: "draft.ernestomeda.spec", en: "Engineered Italian contemporary kitchens" }, ['Эрнестомеда']),
  d('pedini', 'Pedini', 'IT', ['kitchens'], { _k: "draft.pedini.spec", en: "Curved & bespoke Italian kitchen cabinetry" }, ['Педини']),

  // 03. Освещение (Flos is published)
  d('artemide', 'Artemide', 'IT', ['lighting'], { _k: "draft.artemide.spec", en: "Iconic architectural & decorative lighting" }, ['Артемиде']),
  d('vibia', 'Vibia', 'ES', ['lighting'], { _k: "draft.vibia.spec", en: "Minimalist spatial lighting compositions" }, ['Вибиа']),
  d('occhio', 'Occhio', 'DE', ['lighting'], { _k: "draft.occhio.spec", en: "Precision lens luminaires & touchless control" }, ['Оккио']),
  d('delta-light', 'Delta Light', 'BE', ['lighting'], { _k: "draft.delta-light.spec", en: "Trimless recessed architectural & landscape light" }, ['Дельта Лайт']),
  d('iguzzini', 'iGuzzini', 'IT', ['lighting'], { _k: "draft.iguzzini.spec", en: "Museum-grade architectural indoor/outdoor light" }, ['Игуццини']),
  d('foscarini', 'Foscarini', 'IT', ['lighting'], { _k: "draft.foscarini.spec", en: "Sculptural statement lighting fixtures" }, ['Фоскарини']),
  d('tom-dixon', 'Tom Dixon', 'UK', ['lighting'], { _k: "draft.tom-dixon.spec", en: "Brass, copper & blown glass decorative lighting" }, ['Том Диксон']),
  d('bocci', 'Bocci', 'CA', ['lighting'], { _k: "draft.bocci.spec", en: "Hand-blown cascading chandelier installations" }, ['Боччи']),
  d('lasvit', 'Lasvit', 'CZ', ['lighting'], { _k: "draft.lasvit.spec", en: "Bespoke architectural Bohemian crystal lighting" }, ['Ласвит']),
  d('preciosa', 'Preciosa', 'CZ', ['lighting'], { _k: "draft.preciosa.spec", en: "Bespoke Czech crystal architectural chandeliers" }, ['Прециоза']),
  d('louis-poulsen', 'Louis Poulsen', 'DK', ['lighting'], { _k: "draft.louis-poulsen.spec", en: "Danish glare-free architectural icons" }, ['Луис Поульсен']),
  d('davide-groppi', 'Davide Groppi', 'IT', ['lighting'], { _k: "draft.davide-groppi.spec", en: "Minimalist poetic light wires & spots" }, ['Давиде Гроппи']),
  d('lutron', 'Lutron', 'US', ['lighting', 'smart-home'], { _k: "draft.lutron.spec", en: "HomeWorks lighting dimming & motorized shade controls" }, ['Лутрон', 'لوترون']),

  // 04. Сантехника (Gessi is published)
  d('dornbracht', 'Dornbracht', 'DE', ['sanitaryware'], { _k: "draft.dornbracht.spec", en: "Architectural precision brassware & spa" }, ['Дорнбрахт', 'دورنبرخت']),
  d('axor', 'AXOR', 'DE', ['sanitaryware'], { _k: "draft.axor.spec", en: "Designer bathroom collections (Hansgrohe Group)" }, ['Аксор']),
  d('hansgrohe', 'Hansgrohe', 'DE', ['sanitaryware'], { _k: "draft.hansgrohe.spec", en: "Rainfinity showers & iBox universal rough-ins" }, ['Хансгрое']),
  d('grohe', 'Grohe', 'DE', ['sanitaryware'], { _k: "draft.grohe.spec", en: "Architectural brassware & concealed cisterns" }, ['Грое']),
  d('fantini', 'Fantini', 'IT', ['sanitaryware'], { _k: "draft.fantini.spec", en: "Architectural Italian faucets & bath valves" }, ['Фантини']),
  d('vola', 'VOLA', 'DK', ['sanitaryware'], { _k: "draft.vola.spec", en: "Modular Scandinavian architectural taps" }, ['Вола']),
  d('thg-paris', 'THG Paris', 'FR', ['sanitaryware'], { _k: "draft.thg-paris.spec", en: "Haute-couture French crystal, gold & porcelain taps" }, ['ТХГ Париж']),
  d('kohler', 'Kohler', 'US', ['sanitaryware'], { _k: "draft.kohler.spec", en: "Smart WCs, architectural basins & fixtures" }, ['Колер']),
  d('toto', 'TOTO', 'JP', ['sanitaryware'], { _k: "draft.toto.spec", en: "Flagship Japanese Neorest & Washlet smart toilets" }, ['Тото', 'توتو']),
  d('duravit', 'Duravit', 'DE', ['sanitaryware'], { _k: "draft.duravit.spec", en: "Designer sanitary ceramics & SensoWash systems" }, ['Дюравит']),
  d('villeroy-boch', 'Villeroy & Boch', 'DE', ['sanitaryware'], { _k: "draft.villeroy-boch.spec", en: "TitanCeram basins & Quaryl wellness tubs" }, ['Виллерой энд Бох']),
  d('antoniolupi', 'Antoniolupi', 'IT', ['sanitaryware'], { _k: "draft.antoniolupi.spec", en: "Sculptural stone & Cristalmood bath architecture" }, ['Антониолупи']),
  d('agape', 'Agape', 'IT', ['sanitaryware'], { _k: "draft.agape.spec", en: "Iconic architectural bathroom furnishings" }, ['Агапе']),
  d('cea-design', 'CEA Design', 'IT', ['sanitaryware'], { _k: "draft.cea-design.spec", en: "Marine-grade AISI 316L stainless steel brassware" }, ['СЕА Дизайн']),

  // 05. Мебельная фурнитура (Blum, Hettich, Hafele are published)
  d('grass', 'Grass', 'AT', ['furniture-hardware'], { _k: "draft.grass.spec", en: "Austrian Vionaro drawer & Dynapro runners" }, ['Грасс']),
  d('salice', 'Salice', 'IT', ['furniture-hardware'], { _k: "draft.salice.spec", en: "Invisible Air hinges & concealed pocket door hardware" }, ['Саличе']),
  d('fgv', 'FGV', 'IT', ['furniture-hardware'], { _k: "draft.fgv.spec", en: "Italian cabinet hinges & soft-close runners" }, []),
  d('kessebohmer', 'Kesseböhmer', 'DE', ['furniture-hardware'], { _k: "draft.kessebohmer.spec", en: "Pantry tandem racks & corner LeMans hardware" }, ['Кессебемер', 'Kessebohmer']),
  d('vauth-sagel', 'Vauth-Sagel', 'DE', ['furniture-hardware'], { _k: "draft.vauth-sagel.spec", en: "Modular corner & tall larder storage hardware" }, ['Ваут Загель']),
  d('sugatsune', 'Sugatsune', 'JP', ['furniture-hardware'], { _k: "draft.sugatsune.spec", en: "Japanese stainless & coplanar architectural hardware" }, ['Сугацуне']),

  // 06. Камень и поверхности
  d('cosentino', 'Cosentino', 'ES', ['stone-surfaces'], { _k: "draft.cosentino.spec", en: "Architectural stone surfaces group (Spain)" }, ['Косентино']),
  d('dekton', 'Dekton', 'ES', ['stone-surfaces'], { _k: "draft.dekton.spec", en: "Ultracompact sintered slab surfaces (Cosentino)" }, ['Дектон']),
  d('silestone', 'Silestone', 'ES', ['stone-surfaces'], { _k: "draft.silestone.spec", en: "Low-silica hybrid mineral quartz surfaces (Cosentino)" }, ['Сайлестоун']),
  d('neolith', 'Neolith', 'ES', ['stone-surfaces'], { _k: "draft.neolith.spec", en: "Architectural large-format sintered stone slabs" }, ['Неолит']),
  d('caesarstone', 'Caesarstone', 'IL', ['stone-surfaces'], { _k: "draft.caesarstone.spec", en: "Engineered quartz & porcelain countertop surfaces" }, ['Цезарстоун']),
  d('sapienstone', 'SapienStone', 'IT', ['stone-surfaces'], { _k: "draft.sapienstone.spec", en: "Through-vein Italian porcelain worktops" }, ['Сапиенстоун']),
  d('antolini', 'Antolini', 'IT', ['stone-surfaces'], { _k: "draft.antolini.spec", en: "Curated natural marble, quartzite & precious slabs" }, ['Антолини']),
  d('lapitec', 'Lapitec', 'IT', ['stone-surfaces'], { _k: "draft.lapitec.spec", en: "Full-body Italian sintered stone slabs" }, ['Лапитек']),
  d('technistone', 'Technistone', 'CZ', ['stone-surfaces'], { _k: "draft.technistone.spec", en: "European engineered quartz stone surfaces" }, ['Технистоун']),

  // 07. Мебель класса Ultra Luxury (Fendi Casa is published)
  d('bentley-home', 'Bentley Home', 'UK', ['ultra-luxury'], { _k: "draft.bentley-home.spec", en: "Couture veneer & handcrafted saddle leather" }, ['Бентли Хоум']),
  d('visionnaire', 'Visionnaire', 'IT', ['ultra-luxury'], { _k: "draft.visionnaire.spec", en: "Architectural Italian haute-couture living estates" }, ['Визионер', 'Вижионер']),
  d('roberto-cavalli-home', 'Roberto Cavalli Home Interiors', 'IT', ['ultra-luxury'], { _k: "draft.roberto-cavalli-home.spec", en: "Glamour couture villa seating & statement rooms" }, ['Roberto Cavalli', 'Роберто Кавалли']),
  d('armani-casa', 'Armani/Casa', 'IT', ['ultra-luxury'], { _k: "draft.armani-casa.spec", en: "Serene couture geometry by Giorgio Armani" }, ['Armani Casa', 'Армани Каса']),
  d('versace-home', 'Versace Home', 'IT', ['ultra-luxury'], { _k: "draft.versace-home.spec", en: "Opulent Baroque & Neo-classical Medusa suites" }, ['Версаче Хоум']),
  d('dolce-gabbana-casa', 'Dolce&Gabbana Casa', 'IT', ['ultra-luxury'], { _k: "draft.dolce-gabbana-casa.spec", en: "High-craft Sicilian heritage couture furniture" }, ['Дольче Габбана']),
  d('henge', 'Henge', 'IT', ['ultra-luxury'], { _k: "draft.henge.spec", en: "Atelier-cast bronze, fossil wood & stone art pieces" }, ['Хендж']),
  d('boca-do-lobo', 'Boca do Lobo', 'PT', ['ultra-luxury'], { _k: "draft.boca-do-lobo.spec", en: "Limited-edition sculptural collectible furniture" }, ['Бока до Лобо']),
  d('turri', 'Turri', 'IT', ['ultra-luxury'], { _k: "draft.turri.spec", en: "Tailored contemporary luxury bedroom & dining" }, ['Турри']),
  d('longhi', 'Longhi', 'IT', ['ultra-luxury'], { _k: "draft.longhi.spec", en: "Metallic trim luxury sofas & interior doors" }, ['Лонги']),
  d('rugiano', 'Rugiano', 'IT', ['ultra-luxury'], { _k: "draft.rugiano.spec", en: "Hand-forged bronze, leather & stone furnishings" }, ['Руджиано']),

  // 08. Дизайнерская мебель
  d('poltrona-frau', 'Poltrona Frau', 'IT', ['designer-furniture'], { _k: "draft.poltrona-frau.spec", en: "Heritage Italian Pelle Frau® architectural seating" }, ['Полтрона Фрау']),
  d('edra', 'Edra', 'IT', ['designer-furniture'], { _k: "draft.edra.spec", en: "Avant-garde artistic sofas & sculptural seating" }, ['Эдра']),
  d('roche-bobois', 'Roche Bobois', 'FR', ['designer-furniture'], { _k: "draft.roche-bobois.spec", en: "French creative couture & iconic Mah Jong seating" }, ['Рош Бобуа']),
  d('cappellini', 'Cappellini', 'IT', ['designer-furniture'], { _k: "draft.cappellini.spec", en: "Experimental modern collector furniture pieces" }, ['Каппеллини']),
  d('knoll', 'Knoll', 'US', ['designer-furniture'], { _k: "draft.knoll.spec", en: "Authentic Bauhaus & Mid-Century modernist icons" }, ['Нолл', 'Кнолл']),
  d('vitra', 'Vitra', 'CH', ['designer-furniture'], { _k: "draft.vitra.spec", en: "Swiss engineering & licensed Eames/Prouvé classics" }, ['Витра']),
  d('walter-knoll', 'Walter Knoll', 'DE', ['designer-furniture'], { _k: "draft.walter-knoll.spec", en: "German executive tailoring in leather & wool" }, ['Вальтер Нолл']),
  d('ligne-roset', 'Ligne Roset', 'FR', ['designer-furniture'], { _k: "draft.ligne-roset.spec", en: "Contemporary French seating including Togo" }, ['Линь Розет']),

  // 09. Гардеробные системы (Poliform, Porro already defined cleanly in cat-01)
  d('rimadesio', 'Rimadesio', 'IT', ['dressing-systems', 'doors-partitions'], { _k: "draft.rimadesio.spec", en: "Italian glass wardrobes & architectural room dividers" }, ['Римадезио']),
  d('lema', 'Lema', 'IT', ['dressing-systems'], { _k: "draft.lema.spec", en: "Made-to-measure Italian Armadio al Centimetro closets" }, ['Лема']),
  d('misuraemme', 'MisuraEmme', 'IT', ['dressing-systems'], { _k: "draft.misuraemme.spec", en: "Modular Italian walk-in closets & glass vitrines" }, ['МизураЭмме']),
  d('pianca', 'Pianca', 'IT', ['dressing-systems'], { _k: "draft.pianca.spec", en: "Customizable timber & lacquer wardrobe walls" }, ['Пьянка']),

  // 10. Бытовая техника
  d('gaggenau', 'Gaggenau', 'DE', ['home-appliances'], { _k: "draft.gaggenau.spec", en: "Flagship German 400-series culinary & wine columns" }, ['Гаггенау', 'جاجيناو']),
  d('miele', 'Miele', 'DE', ['home-appliances'], { _k: "draft.miele.spec", en: "ArtLine handleless ovens & silent laundry appliances" }, ['Миле', 'ميلي']),
  d('sub-zero', 'Sub-Zero', 'US', ['home-appliances'], { _k: "draft.sub-zero.spec", en: "Architectural built-in refrigeration & wine storage" }, ['Саб-Зиро']),
  d('wolf', 'Wolf', 'US', ['home-appliances'], { _k: "draft.wolf.spec", en: "Pro-grade induction, gas ranges & steam ovens" }, ['Вульф']),
  d('v-zug', 'V-ZUG', 'CH', ['home-appliances'], { _k: "draft.v-zug.spec", en: "Swiss Excellence Line steam ovens & refresh cabinets" }, ['В-Цуг']),
  d('smeg', 'Smeg', 'IT', ['home-appliances'], { _k: "draft.smeg.spec", en: "Architectural Italian Dolce Stil Novo kitchen suites" }, ['Смег']),
  d('liebherr', 'Liebherr', 'DE', ['home-appliances'], { _k: "draft.liebherr.spec", en: "German Monolith built-in refrigeration & BioFresh" }, ['Либхер']),
  d('siemens', 'Siemens', 'DE', ['home-appliances'], { _k: "draft.siemens.spec", en: "studioLine smart connected German kitchen appliances" }, ['Сименс']),
  d('bosch', 'Bosch', 'DE', ['home-appliances'], { _k: "draft.bosch.spec", en: "German Serie 8 built-in cooking & laundry hardware" }, ['Бош']),
  d('fisher-paykel', 'Fisher & Paykel', 'NZ', ['home-appliances'], { _k: "draft.fisher-paykel.spec", en: "Integrated DishDrawer & CoolDrawer architectural pods" }, ['Фишер Пайкел']),

  // 11. Плитка и керамогранит
  d('florim', 'Florim', 'IT', ['tiles-porcelain'], { _k: "draft.florim.spec", en: "Italian oversized Magnum ceramic slabs & stone veins" }, ['Флорим']),
  d('atlas-concorde', 'Atlas Concorde', 'IT', ['tiles-porcelain'], { _k: "draft.atlas-concorde.spec", en: "Architectural Marvel marble-look & outdoor 20mm pavers" }, ['Атлас Конкорд']),
  d('porcelanosa', 'Porcelanosa', 'ES', ['tiles-porcelain'], { _k: "draft.porcelanosa.spec", en: "Spanish large-format ceramics & architectural surfaces" }, ['Порселаноса']),
  d('marazzi', 'Marazzi', 'IT', ['tiles-porcelain'], { _k: "draft.marazzi.spec", en: "Grande oversized slabs & Italian architectural ceramics" }, ['Марацци']),
  d('laminam', 'Laminam', 'IT', ['tiles-porcelain'], { _k: "draft.laminam.spec", en: "Ultra-thin Italian architectural ceramic slabs" }, ['Ламинам']),
  d('mirage', 'Mirage', 'IT', ['tiles-porcelain'], { _k: "draft.mirage.spec", en: "Italian indoor-to-pool architectural porcelain collections" }, ['Мираж']),
  d('mutina', 'Mutina', 'IT', ['tiles-porcelain'], { _k: "draft.mutina.spec", en: "Boutique Italian designer relief & artisanal tiles" }, ['Мутина']),
  d('refin', 'Refin', 'IT', ['tiles-porcelain'], { _k: "draft.refin.spec", en: "Travertine & mineral-inspired Italian porcelain" }, ['Рефин']),
  d('fiandre', 'Fiandre', 'IT', ['tiles-porcelain'], { _k: "draft.fiandre.spec", en: "Maximum oversized slabs & high-traffic porcelain" }, ['Фиандре']),
  d('rak-ceramics', 'RAK Ceramics', 'AE', ['tiles-porcelain'], { _k: "draft.rak-ceramics.spec", en: "UAE-made Maximus mega-slabs & porcelain cladding" }, ['РАК Керамикс', 'سيراميك رأس الخيمة']),

  // 12. Паркет и напольные покрытия
  d('listone-giordano', 'Listone Giordano', 'IT', ['parquet-flooring'], { _k: "draft.listone-giordano.spec", en: "Certified Italian Atelier architectural oak parquet" }, ['Листоне Джордано']),
  d('bauwerk', 'Bauwerk', 'CH', ['parquet-flooring'], { _k: "draft.bauwerk.spec", en: "Swiss precision 2-layer Cradle-to-Cradle hardwood" }, ['Бауверк']),
  d('mafi', 'mafi', 'AT', ['parquet-flooring'], { _k: "draft.mafi.spec", en: "All-natural Austrian broadloom thermo-treated oak planks" }, ['Мафи']),
  d('kahrs', 'Kährs', 'SE', ['parquet-flooring'], { _k: "draft.kahrs.spec", en: "Swedish multi-layer engineered wood flooring" }, ['Черс', 'Kahrs']),
  d('boen', 'Boen', 'NO', ['parquet-flooring'], { _k: "draft.boen.spec", en: "Nordic wide-plank & herringbone hardwood floors" }, ['Боен']),
  d('berti', 'Berti', 'IT', ['parquet-flooring'], { _k: "draft.berti.spec", en: "Bespoke Italian geometric & inlaid timber medallions" }, ['Берти']),
  d('cp-parquet', 'CP Parquet', 'IT', ['parquet-flooring'], { _k: "draft.cp-parquet.spec", en: "Thick-lamella Italian oak & smoked walnut planks" }, ['СП Паркет']),
  d('tarkett', 'Tarkett', 'FR', ['parquet-flooring'], { _k: "draft.tarkett.spec", en: "Architectural wood & acoustic contract flooring" }, ['Таркетт']),

  // 13. Двери и перегородки (Rimadesio already defined in cat-09)
  d('lualdi', 'Lualdi', 'IT', ['doors-partitions'], { _k: "draft.lualdi.spec", en: "Architectural Rasomuro flush doors & wooden paneling" }, ['Луальди']),
  d('barausse', 'Barausse', 'IT', ['doors-partitions'], { _k: "draft.barausse.spec", en: "Architectural flush timber doors & acoustic ratings" }, ['Барауссе']),
  d('garofoli', 'Garofoli', 'IT', ['doors-partitions'], { _k: "draft.garofoli.spec", en: "Coordinated timber doors, boiserie & parquet finishes" }, ['Гарофоли']),
  d('adl', 'ADL', 'IT', ['doors-partitions'], { _k: "draft.adl.spec", en: "Avant-garde hinged, pivot & glazed divider systems" }, ['АДЛ']),
  d('eclisse', 'Eclisse', 'IT', ['doors-partitions'], { _k: "draft.eclisse.spec", en: "Architectural concealed pocket door frames & Syntesis" }, ['Эклиссе']),
  d('scrigno', 'Scrigno', 'IT', ['doors-partitions'], { _k: "draft.scrigno.spec", en: "Precision Italian pocket & flush door metal sub-frames" }, ['Скриньо']),

  // 14. Дверная фурнитура (Hafele is published cross-linked)
  d('olivari', 'Olivari', 'IT', ['door-hardware'], { _k: "draft.olivari.spec", en: "Architectural brass levers crafted in Italy since 1911" }, ['Оливари']),
  d('fsb', 'FSB', 'DE', ['door-hardware'], { _k: "draft.fsb.spec", en: "Architectural stainless, bronze & black levers" }, ['ФСБ']),
  d('colombo-design', 'Colombo Design', 'IT', ['door-hardware'], { _k: "draft.colombo-design.spec", en: "Italian contemporary handles & bath fittings" }, ['Коломбо']),
  d('valli', 'Valli', 'IT', ['door-hardware'], { _k: "draft.valli.spec", en: "Designer Italian architectural levers (ASSA ABLOY)" }, ['Валли', 'Valli&Valli']),
  d('d-line', 'd line', 'DK', ['door-hardware'], { _k: "draft.d-line.spec", en: "Knud Holscher marine stainless door & bath hardware" }, ['д лайн']),
  d('dormakaba', 'dormakaba', 'CH', ['door-hardware'], { _k: "draft.dormakaba.spec", en: "Concealed door closers, pivots & smart access" }, ['Дормакаба']),
  d('assa-abloy', 'ASSA ABLOY', 'SE', ['door-hardware'], { _k: "draft.assa-abloy.spec", en: "Global architectural locksets, hinges & smart cylinders" }, ['Асса Аблой']),

  // 15. Оконные и фасадные системы
  d('schuco', 'Schüco', 'DE', ['windows-facades'], { _k: "draft.schuco.spec", en: "German engineered panoramic aluminum facade systems" }, ['Шуко', 'Schuco']),
  d('reynaers', 'Reynaers', 'BE', ['windows-facades'], { _k: "draft.reynaers.spec", en: "HiFinity ultra-slim sliding glass & curtain walls" }, ['Рейнарс']),
  d('technal', 'Technal', 'FR', ['windows-facades'], { _k: "draft.technal.spec", en: "Architectural thermal-break windows & glass facades" }, ['Текнал']),
  d('aluprof', 'Aluprof', 'PL', ['windows-facades'], { _k: "draft.aluprof.spec", en: "High-span modern architectural aluminum systems" }, ['Алюпроф']),
  d('cortizo', 'Cortizo', 'ES', ['windows-facades'], { _k: "draft.cortizo.spec", en: "Cor Vision minimal 20mm architectural glass sliders" }, ['Кортизо']),
  d('jansen', 'Jansen', 'CH', ['windows-facades'], { _k: "draft.jansen.spec", en: "Swiss ultra-slim architectural steel frame windows" }, ['Янсен']),
  d('vitrocsa', 'Vitrocsa', 'CH', ['windows-facades'], { _k: "draft.vitrocsa.spec", en: "Original Swiss frameless minimal panoramic glass walls" }, ['Витрокса']),
  d('sky-frame', 'Sky-Frame', 'CH', ['windows-facades'], { _k: "draft.sky-frame.spec", en: "Flush-threshold motorized architectural glass sliders" }, ['Скай Фрейм']),
  d('minimal-windows', 'minimal windows', 'LU', ['windows-facades'], { _k: "draft.minimal-windows.spec", en: "Frameless architectural sliding systems by KELLER AG" }, ['KELLER minimal windows', 'Минимал Виндоуз']),

  // 16. Уличная мебель
  d('kettal', 'Kettal', 'ES', ['outdoor-furniture'], { _k: "draft.kettal.spec", en: "Bespoke luxury outdoor pavilions & terrace seating" }, ['Кеттал']),
  d('roda', 'Roda', 'IT', ['outdoor-furniture'], { _k: "draft.roda.spec", en: "High-craft Italian indoor-outdoor teak furniture" }, ['Рода']),
  d('tribu', 'Tribù', 'BE', ['outdoor-furniture'], { _k: "draft.tribu.spec", en: "Quiet discreet Belgian outdoor teak & stone suites" }, ['Трибю', 'Tribu']),
  d('dedon', 'Dedon', 'DE', ['outdoor-furniture'], { _k: "draft.dedon.spec", en: "Hand-woven weatherproof luxury outdoor sculptures" }, ['Дедон']),
  d('paola-lenti', 'Paola Lenti', 'IT', ['outdoor-furniture'], { _k: "draft.paola-lenti.spec", en: "Vibrant color-fast Italian couture pool furniture" }, ['Паола Ленти']),
  d('talenti', 'Talenti', 'IT', ['outdoor-furniture'], { _k: "draft.talenti.spec", en: "Italian contemporary living translated outdoors" }, ['Таленти']),
  d('royal-botania', 'Royal Botania', 'BE', ['outdoor-furniture'], { _k: "draft.royal-botania.spec", en: "Refined outdoor dining, loungers & exterior lighting" }, ['Роял Ботания']),
  d('ethimo', 'Ethimo', 'IT', ['outdoor-furniture'], { _k: "draft.ethimo.spec", en: "Warm Mediterranean timber & outdoor dining" }, ['Этимо']),
  d('gandia-blasco', 'Gandia Blasco', 'ES', ['outdoor-furniture'], { _k: "draft.gandia-blasco.spec", en: "Minimalist architectural outdoor daybeds & pergolas" }, ['Гандиа Бласко']),

  // 17. Умный дом & 18. Электрика (Lutron in cat-03; Gira & JUNG shared between 17 & 18)
  d('crestron', 'Crestron', 'US', ['smart-home'], { _k: "draft.crestron.spec", en: "Enterprise home automation, touchscreens & AV" }, ['Крестрон']),
  d('control4', 'Control4', 'US', ['smart-home'], { _k: "draft.control4.spec", en: "Unified residential OS for lighting, climate & media" }, ['Контрол 4']),
  d('savant', 'Savant', 'US', ['smart-home'], { _k: "draft.savant.spec", en: "Apple-ecosystem friendly architectural home automation" }, ['Савант']),
  d('gira', 'Gira', 'DE', ['smart-home', 'electrical'], { _k: "draft.gira.spec", en: "German KNX G1 panels & Type G switches in stone/metal" }, ['Гира', 'جيرا']),
  d('jung', 'JUNG', 'DE', ['smart-home', 'electrical'], { _k: "draft.jung.spec", en: "Iconic LS 990 architectural metal switches & KNX controls" }, ['Юнг']),
  d('schneider-electric', 'Schneider Electric', 'FR', ['electrical'], { _k: "draft.schneider-electric.spec", en: "DEWA switchgear protection & architectural wiring" }, ['Шнайдер Электрик']),
  d('abb', 'ABB', 'CH', ['electrical'], { _k: "draft.abb.spec", en: "Switchgear breakers & commercial/villa KNX automation" }, ['АББ']),
  d('legrand', 'Legrand', 'FR', ['electrical'], { _k: "draft.legrand.spec", en: "Architectural French wiring plates for UAE BS Type G" }, ['Легран']),
  d('bticino', 'BTicino', 'IT', ['electrical'], { _k: "draft.bticino.spec", en: "Italian Living Now flush designer switches & intercoms" }, ['БТичино']),

  // 19. Кондиционирование и вентиляция
  d('daikin', 'Daikin', 'JP', ['hvac'], { _k: "draft.daikin.spec", en: "Tropical T3 VRV air conditioning & clean air systems" }, ['Дайкин']),
  d('mitsubishi-electric', 'Mitsubishi Electric', 'JP', ['hvac'], { _k: "draft.mitsubishi-electric.spec", en: "Ultra-silent VRF indoor units & Lossnay fresh air" }, ['Митсубиси Электрик']),
  d('carrier', 'Carrier', 'US', ['hvac'], { _k: "draft.carrier.spec", en: "Heavy-duty tropical chilled water FCU & chiller plants" }, ['Кэрриер']),
  d('trane', 'Trane', 'US', ['hvac'], { _k: "draft.trane.spec", en: "Commercial & large villa chiller climate control" }, ['Трейн']),
  d('lg', 'LG', 'KR', ['hvac'], { _k: "draft.lg.spec", en: "High-efficiency tropical Multi V HVAC systems" }, ['ЛДжи']),

  // 20. Водоснабжение
  d('geberit', 'Geberit', 'CH', ['plumbing-water'], { _k: "draft.geberit.spec", en: "Concealed cistern frames, Sigma plates & Silent drainage" }, ['Геберит', 'جيبيريت']),
  d('rehau', 'REHAU', 'DE', ['plumbing-water'], { _k: "draft.rehau.spec", en: "Compression-sleeve RAUTITAN piping & acoustic stacks" }, ['Рехау']),
  d('viega', 'Viega', 'DE', ['plumbing-water'], { _k: "draft.viega.spec", en: "German press-fitting lines & Advantix Vario flush drains" }, ['Виега']),
  d('uponor', 'Uponor', 'DE', ['plumbing-water'], { _k: "draft.uponor.spec", en: "Quick&Easy PEX-a residential plumbing systems" }, ['Упонор']),
  d('tece', 'TECE', 'DE', ['plumbing-water'], { _k: "draft.tece.spec", en: "Architectural flush plates & linear shower channels" }, ['Текэ', 'Тece']),

  // 21. Строительные материалы
  d('knauf', 'Knauf', 'DE', ['construction-materials'], { _k: "draft.knauf.spec", en: "Diamant acoustic boards & exterior/wet Aquapanel" }, ['Кнауф']),
  d('sika', 'Sika', 'CH', ['construction-materials'], { _k: "draft.sika.spec", en: "Swiss waterproofing membranes, epoxies & sealants" }, ['Зика', 'Сика']),
  d('mapei', 'Mapei', 'IT', ['construction-materials'], { _k: "draft.mapei.spec", en: "Deformable S2 stone adhesives & swimming-pool grouts" }, ['Мапеи']),
  d('saint-gobain', 'Saint-Gobain', 'FR', ['construction-materials'], { _k: "draft.saint-gobain.spec", en: "Architectural acoustic wool & specialty glass" }, ['Сен-Гобен']),
  d('weber', 'Weber', 'FR', ['construction-materials'], { _k: "draft.weber.spec", en: "High-strength screeds, tile adhesives & renders" }, ['Вебер']),

  // 22. Декоративные покрытия
  d('oikos', 'Oikos', 'IT', ['decorative-coatings'], { _k: "draft.oikos.spec", en: "Solvent-free Italian mineral paints & stone textures" }, ['Ойкос']),
  d('novacolor', 'Novacolor', 'IT', ['decorative-coatings'], { _k: "draft.novacolor.spec", en: "Architectural Wall2Floor microcement & liquid metals" }, ['Новаколор']),
  d('san-marco', 'San Marco', 'IT', ['decorative-coatings'], { _k: "draft.san-marco.spec", en: "Venetian Marmorino plasters & matte emulsions" }, ['Сан Марко']),
  d('giorgio-graesan', 'Giorgio Graesan', 'IT', ['decorative-coatings'], { _k: "draft.giorgio-graesan.spec", en: "Artisan lime Pietra Spaccata & mineral wall finishes" }, ['Джорджо Граесан']),

  // 23. Обои и текстиль
  d('dedar', 'Dedar', 'IT', ['wallpaper-textiles'], { _k: "draft.dedar.spec", en: "Milanese couture drapery, upholstery & silk wallcoverings" }, ['Дедар']),
  d('elitis', 'Élitis', 'FR', ['wallpaper-textiles'], { _k: "draft.elitis.spec", en: "French 3D sculpted wallcoverings, raffia & murals" }, ['Elitis', 'Элитис']),
  d('rubelli', 'Rubelli', 'IT', ['wallpaper-textiles'], { _k: "draft.rubelli.spec", en: "Historic Venetian silk brocades & architectural fabrics" }, ['Рубелли']),
  d('zoffany', 'Zoffany', 'UK', ['wallpaper-textiles'], { _k: "draft.zoffany.spec", en: "British heritage luxury wallcoverings & drapery" }, ['Зоффани']),
  d('pierre-frey', 'Pierre Frey', 'FR', ['wallpaper-textiles'], { _k: "draft.pierre-frey.spec", en: "Parisian bespoke art fabrics, wall murals & rugs" }, ['Пьер Фрей']),
  d('arte', 'Arte', 'BE', ['wallpaper-textiles'], { _k: "draft.arte.spec", en: "Sculptural 3D suede, acoustic & woven wallcoverings" }, ['Арте']),

  // 24. Бассейны и SPA
  d('jacuzzi', 'Jacuzzi', 'US', ['pools-spa'], { _k: "draft.jacuzzi.spec", en: "Architectural hydrotherapy tubs & home wellness" }, ['Джакузи']),
  d('astralpool', 'AstralPool', 'ES', ['pools-spa'], { _k: "draft.astralpool.spec", en: "Complete pool hydraulics, LED underwater & automation" }, ['АстралПул']),
  d('hayward', 'Hayward', 'US', ['pools-spa'], { _k: "draft.hayward.spec", en: "Variable-speed pumps, chillers & salt sanitation" }, ['Хейворд']),
  d('pentair', 'Pentair', 'US', ['pools-spa'], { _k: "draft.pentair.spec", en: "Automated filtration, heat/chillers & water chemistry" }, ['Пентаир']),
  d('klafs', 'KLAFS', 'DE', ['pools-spa'], { _k: "draft.klafs.spec", en: "Architectural bespoke German saunas, hammams & ice fountains" }, ['Клафс']),

  // 25. Аудио и домашние кинотеатры
  d('bang-olufsen', 'Bang & Olufsen', 'DK', ['audio-home-cinema'], { _k: "draft.bang-olufsen.spec", en: "Architectural anodized aluminum audio & Beovision screens" }, ['Bang and Olufsen', 'B&O', 'Бэнг энд Олуфсен']),
  d('bowers-wilkins', 'Bowers & Wilkins', 'UK', ['audio-home-cinema'], { _k: "draft.bowers-wilkins.spec", en: "Studio-reference architectural in-wall & 800 Series sound" }, ['B&W', 'Бауэрс энд Уилкинс']),
  d('sonos', 'Sonos', 'US', ['audio-home-cinema'], { _k: "draft.sonos.spec", en: "Seamless wireless multi-room villa audio streaming" }, ['Сонос']),
  d('bose', 'Bose', 'US', ['audio-home-cinema'], { _k: "draft.bose.spec", en: "Weatherproof FreeSpace outdoor & poolscape speakers" }, ['Боуз']),
  d('focal', 'Focal', 'FR', ['audio-home-cinema'], { _k: "draft.focal.spec", en: "French high-fidelity Utopia & 1000-series cinema speakers" }, ['Фокал']),
]
