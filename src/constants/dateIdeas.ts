import { DateIdea } from '../types';

export const DATE_IDEAS: DateIdea[] = [
  // Romantyczne
  { id: '1', text: 'Kolacja przy świecach w domu', categories: ['romantic', 'indoor', 'budget'], iconName: 'flame-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '2', text: 'Piknik pod gwiazdami', categories: ['romantic', 'outdoor'], iconName: 'star-outline', seasons: ['spring', 'summer'], budgetLevel: 'low', location: ['outdoor'] },
  { id: '3', text: 'Wspólna kąpiel z bąbelkami i muzyką', categories: ['romantic', 'indoor'], iconName: 'water-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '4', text: 'Napisać do siebie listy miłosne', categories: ['romantic', 'indoor', 'budget'], iconName: 'mail-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '5', text: 'Taniec w salonie przy ulubionych piosenkach', categories: ['romantic', 'indoor', 'budget'], iconName: 'musical-notes-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '6', text: 'Zachód słońca na dachu lub wzgórzu', categories: ['romantic', 'outdoor', 'budget'], iconName: 'sunny-outline', seasons: ['spring', 'summer', 'autumn'], budgetLevel: 'low', location: ['outdoor'] },
  { id: '7', text: 'Masaż dla dwojga w spa', categories: ['romantic', 'indoor'], iconName: 'flower-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'high', location: ['indoor'] },
  { id: '8', text: 'Wspólne oglądanie albumu ze zdjęciami', categories: ['romantic', 'indoor', 'budget'], iconName: 'images-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '9', text: 'Nocny spacer po mieście', categories: ['romantic', 'outdoor', 'budget'], iconName: 'moon-outline', seasons: ['spring', 'summer', 'autumn'], budgetLevel: 'low', location: ['outdoor'] },
  { id: '10', text: 'Śniadanie do łóżka z niespodzianką', categories: ['romantic', 'indoor', 'budget', 'food'], iconName: 'cafe-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },

  // Przygodowe
  { id: '11', text: 'Escape room dla dwojga', categories: ['adventure', 'indoor'], iconName: 'key-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '12', text: 'Wspinaczka na ściance', categories: ['adventure', 'indoor', 'active'], iconName: 'trending-up-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '13', text: 'Wycieczka rowerowa za miasto', categories: ['adventure', 'outdoor', 'active'], iconName: 'bicycle-outline', seasons: ['spring', 'summer', 'autumn'], budgetLevel: 'low', location: ['outdoor'] },
  { id: '14', text: 'Paintball lub laser tag', categories: ['adventure', 'active'], iconName: 'flash-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor', 'outdoor'] },
  { id: '15', text: 'Lot balonem', categories: ['adventure', 'outdoor'], iconName: 'airplane-outline', seasons: ['spring', 'summer', 'autumn'], budgetLevel: 'high', location: ['outdoor'] },
  { id: '16', text: 'Kajaki lub spływ rzeką', categories: ['adventure', 'outdoor', 'active'], iconName: 'boat-outline', seasons: ['spring', 'summer'], budgetLevel: 'medium', location: ['outdoor'] },
  { id: '17', text: 'Nocowanie pod namiotem', categories: ['adventure', 'outdoor'], iconName: 'bonfire-outline', seasons: ['spring', 'summer'], budgetLevel: 'low', location: ['outdoor'] },
  { id: '18', text: 'Wycieczka do nieznanego miasta', categories: ['adventure', 'outdoor'], iconName: 'map-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['outdoor'] },
  { id: '19', text: 'Jazda gokartami', categories: ['adventure', 'active'], iconName: 'speedometer-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '20', text: 'Park linowy w koronach drzew', categories: ['adventure', 'outdoor', 'active'], iconName: 'leaf-outline', seasons: ['spring', 'summer', 'autumn'], budgetLevel: 'medium', location: ['outdoor'] },

  // W domu
  { id: '21', text: 'Maraton filmowy z popcornem', categories: ['indoor', 'budget'], iconName: 'film-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '22', text: 'Wieczór gier planszowych', categories: ['indoor', 'budget'], iconName: 'dice-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '23', text: 'Wspólne gotowanie egzotycznego dania', categories: ['indoor', 'food', 'creative'], iconName: 'restaurant-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '24', text: 'Budowanie fortu z poduszek i koców', categories: ['indoor', 'budget', 'creative'], iconName: 'home-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '25', text: 'Wieczór karaoke w domu', categories: ['indoor', 'budget'], iconName: 'mic-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '26', text: 'Puzzle na 1000 elementów', categories: ['indoor', 'budget'], iconName: 'extension-puzzle-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '27', text: 'Wieczór degustacji win lub serów', categories: ['indoor', 'food'], iconName: 'wine-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '28', text: 'Wspólne malowanie obrazu', categories: ['indoor', 'creative', 'budget'], iconName: 'color-palette-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '29', text: 'Granie razem w gry wideo', categories: ['indoor', 'budget'], iconName: 'game-controller-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '30', text: 'Robienie domowych sushi', categories: ['indoor', 'food', 'creative'], iconName: 'fish-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },

  // Na zewnątrz
  { id: '31', text: 'Spacer po botanicznym ogrodzie', categories: ['outdoor', 'budget'], iconName: 'rose-outline', seasons: ['spring', 'summer', 'autumn'], budgetLevel: 'low', location: ['outdoor'] },
  { id: '32', text: 'Piknik w parku z koszem pełnym smakołyków', categories: ['outdoor', 'food', 'romantic'], iconName: 'basket-outline', seasons: ['spring', 'summer'], budgetLevel: 'low', location: ['outdoor'] },
  { id: '33', text: 'Wycieczka do zoo lub oceanarium', categories: ['outdoor'], iconName: 'paw-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['outdoor'] },
  { id: '34', text: 'Jazda na łyżwach', categories: ['outdoor', 'active'], iconName: 'snow-outline', seasons: ['autumn', 'winter'], budgetLevel: 'low', location: ['indoor', 'outdoor'] },
  { id: '35', text: 'Wspólne bieganie w parku', categories: ['outdoor', 'active', 'budget'], iconName: 'walk-outline', seasons: ['spring', 'summer', 'autumn'], budgetLevel: 'low', location: ['outdoor'] },
  { id: '36', text: 'Rejs statkiem po rzece', categories: ['outdoor', 'romantic'], iconName: 'boat-outline', seasons: ['spring', 'summer'], budgetLevel: 'medium', location: ['outdoor'] },
  { id: '37', text: 'Wycieczka na targ staroci', categories: ['outdoor', 'budget'], iconName: 'search-outline', seasons: ['spring', 'summer', 'autumn'], budgetLevel: 'low', location: ['outdoor'] },
  { id: '38', text: 'Obserwowanie gwiazd z teleskopem', categories: ['outdoor', 'romantic', 'budget'], iconName: 'telescope-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['outdoor'] },
  { id: '39', text: 'Jazda na rolkach po promenadzie', categories: ['outdoor', 'active', 'budget'], iconName: 'footsteps-outline', seasons: ['spring', 'summer'], budgetLevel: 'low', location: ['outdoor'] },
  { id: '40', text: 'Wspólne sadzenie drzewa lub kwiatów', categories: ['outdoor', 'creative', 'budget'], iconName: 'leaf-outline', seasons: ['spring', 'summer'], budgetLevel: 'low', location: ['outdoor'] },

  // Jedzenie
  { id: '41', text: 'Degustacja kuchni tajskiej w restauracji', categories: ['food'], iconName: 'restaurant-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '42', text: 'Food truck tour po mieście', categories: ['food', 'outdoor', 'adventure'], iconName: 'car-outline', seasons: ['spring', 'summer'], budgetLevel: 'medium', location: ['outdoor'] },
  { id: '43', text: 'Wspólne pieczenie ciasta', categories: ['food', 'indoor', 'creative'], iconName: 'pizza-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '44', text: 'Warsztaty kulinarne dla par', categories: ['food', 'creative'], iconName: 'school-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'high', location: ['indoor'] },
  { id: '45', text: 'Śniadanie w nowej kawiarni', categories: ['food', 'budget'], iconName: 'cafe-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '46', text: 'Robienie domowych lodów', categories: ['food', 'indoor', 'budget'], iconName: 'ice-cream-outline', seasons: ['spring', 'summer'], budgetLevel: 'low', location: ['indoor'] },
  { id: '47', text: 'Wieczór fondue czekoladowe', categories: ['food', 'indoor', 'romantic'], iconName: 'heart-outline', seasons: ['autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '48', text: 'Gotowanie obiadu z przepisu babci', categories: ['food', 'indoor', 'budget'], iconName: 'book-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '49', text: 'Degustacja lokalnych piw rzemieślniczych', categories: ['food', 'indoor'], iconName: 'beer-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '50', text: 'Przygotowanie brunch na balkonie', categories: ['food', 'outdoor', 'budget'], iconName: 'sunny-outline', seasons: ['spring', 'summer'], budgetLevel: 'low', location: ['outdoor'] },

  // Kultura
  { id: '51', text: 'Wizyta w muzeum sztuki', categories: ['culture', 'indoor'], iconName: 'easel-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '52', text: 'Koncert ulubionego artysty', categories: ['culture'], iconName: 'musical-notes-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'high', location: ['indoor', 'outdoor'] },
  { id: '53', text: 'Seans w kinie na premierze', categories: ['culture', 'indoor'], iconName: 'film-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '54', text: 'Spektakl w teatrze', categories: ['culture', 'indoor'], iconName: 'ticket-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'high', location: ['indoor'] },
  { id: '55', text: 'Wernisaż w galerii sztuki', categories: ['culture', 'indoor'], iconName: 'image-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '56', text: 'Festiwal muzyczny lub foodowy', categories: ['culture', 'outdoor', 'food'], iconName: 'people-outline', seasons: ['spring', 'summer'], budgetLevel: 'medium', location: ['outdoor'] },
  { id: '57', text: 'Wieczór poezji lub open mic', categories: ['culture', 'indoor'], iconName: 'mic-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '58', text: 'Zwiedzanie zabytkowego zamku', categories: ['culture', 'outdoor', 'adventure'], iconName: 'business-outline', seasons: ['spring', 'summer', 'autumn'], budgetLevel: 'medium', location: ['outdoor'] },
  { id: '59', text: 'Warsztaty ceramiczne dla par', categories: ['culture', 'creative'], iconName: 'hand-left-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '60', text: 'Kino letnie pod chmurką', categories: ['culture', 'outdoor', 'romantic'], iconName: 'film-outline', seasons: ['summer'], budgetLevel: 'low', location: ['outdoor'] },

  // Kreatywne
  { id: '61', text: 'Wspólne rysowanie portretów', categories: ['creative', 'indoor', 'budget'], iconName: 'pencil-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '62', text: 'Sesja zdjęciowa w plenerze', categories: ['creative', 'outdoor'], iconName: 'camera-outline', seasons: ['spring', 'summer', 'autumn'], budgetLevel: 'low', location: ['outdoor'] },
  { id: '63', text: 'Nagranie wspólnego vloga', categories: ['creative', 'indoor'], iconName: 'videocam-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '64', text: 'Stworzenie wspólnej playlisty', categories: ['creative', 'indoor', 'budget'], iconName: 'musical-note-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '65', text: 'Zrobienie albumu ze wspólnymi zdjęciami', categories: ['creative', 'indoor', 'budget'], iconName: 'albums-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '66', text: 'Malowanie na kamieniach', categories: ['creative', 'outdoor', 'budget'], iconName: 'color-palette-outline', seasons: ['spring', 'summer'], budgetLevel: 'low', location: ['outdoor'] },
  { id: '67', text: 'Wspólne pisanie opowiadania', categories: ['creative', 'indoor', 'budget'], iconName: 'create-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '68', text: 'Robienie biżuterii DIY', categories: ['creative', 'indoor', 'budget'], iconName: 'diamond-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '69', text: 'Projektowanie wspólnego tatuażu', categories: ['creative', 'indoor', 'budget'], iconName: 'brush-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '70', text: 'Tworzenie kapsuły czasu', categories: ['creative', 'indoor', 'budget', 'romantic'], iconName: 'time-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },

  // Aktywne
  { id: '71', text: 'Poranny jogging w parku', categories: ['active', 'outdoor', 'budget'], iconName: 'fitness-outline', seasons: ['spring', 'summer', 'autumn'], budgetLevel: 'low', location: ['outdoor'] },
  { id: '72', text: 'Wspólna sesja jogi', categories: ['active', 'indoor', 'budget'], iconName: 'body-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '73', text: 'Tenis lub badminton', categories: ['active', 'outdoor'], iconName: 'tennisball-outline', seasons: ['spring', 'summer', 'autumn'], budgetLevel: 'medium', location: ['outdoor'] },
  { id: '74', text: 'Taniec salsy lub bachaty', categories: ['active', 'indoor', 'romantic'], iconName: 'musical-notes-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '75', text: 'Wycieczka górska z plecakami', categories: ['active', 'outdoor', 'adventure'], iconName: 'trail-sign-outline', seasons: ['spring', 'summer', 'autumn'], budgetLevel: 'low', location: ['outdoor'] },
  { id: '76', text: 'Pływanie w basenie lub jeziorze', categories: ['active', 'outdoor'], iconName: 'water-outline', seasons: ['summer'], budgetLevel: 'low', location: ['indoor', 'outdoor'] },
  { id: '77', text: 'Nauka surfowania razem', categories: ['active', 'outdoor', 'adventure'], iconName: 'water-outline', seasons: ['summer'], budgetLevel: 'high', location: ['outdoor'] },
  { id: '78', text: 'Siłownia lub trening razem', categories: ['active', 'indoor'], iconName: 'barbell-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '79', text: 'Squash lub ping pong', categories: ['active', 'indoor'], iconName: 'tennisball-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '80', text: 'Jazda na nartach lub snowboardzie', categories: ['active', 'outdoor', 'adventure'], iconName: 'snow-outline', seasons: ['winter'], budgetLevel: 'high', location: ['outdoor'] },

  // Budżetowe / za darmo
  { id: '81', text: 'Spacer po nowym osiedlu miasta', categories: ['budget', 'outdoor'], iconName: 'walk-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['outdoor'] },
  { id: '82', text: 'Wspólne czytanie książki na głos', categories: ['budget', 'indoor', 'romantic'], iconName: 'book-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '83', text: 'Wieczór z zagadkami kryminalnymi', categories: ['budget', 'indoor'], iconName: 'search-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '84', text: 'Nauka nowego języka razem', categories: ['budget', 'indoor', 'creative'], iconName: 'language-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '85', text: 'Wspólne oglądanie dokumentu', categories: ['budget', 'indoor'], iconName: 'tv-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '86', text: 'Wirtualna wycieczka po muzeum', categories: ['budget', 'indoor', 'culture'], iconName: 'globe-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '87', text: 'Porządki i dekorowanie pokoju', categories: ['budget', 'indoor', 'creative'], iconName: 'color-wand-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '88', text: 'Noc z grami karcianymi', categories: ['budget', 'indoor'], iconName: 'card-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '89', text: 'Medytacja i relaks razem', categories: ['budget', 'indoor'], iconName: 'leaf-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '90', text: 'Wspólne planowanie wakacji marzeń', categories: ['budget', 'indoor', 'creative'], iconName: 'map-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },

  // Dodatkowe mieszane
  { id: '91', text: 'Wirtualny spacer po neonowym Tokio', categories: ['indoor', 'creative', 'budget'], iconName: 'globe-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '92', text: 'Bitwa na automaty w retro-arkadzie', categories: ['indoor', 'adventure'], iconName: 'game-controller-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '93', text: 'Kolacja w restauracji z widokiem', categories: ['food', 'romantic'], iconName: 'restaurant-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'high', location: ['indoor'] },
  { id: '94', text: 'Wspólne robienie pizzy od zera', categories: ['food', 'indoor', 'creative'], iconName: 'pizza-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '95', text: 'Trampoliny lub park rozrywki', categories: ['active', 'adventure'], iconName: 'happy-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '96', text: 'Warsztaty garncarskie', categories: ['creative', 'culture'], iconName: 'hand-left-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '97', text: 'Wieczór z astrologią - czytanie horoskopów', categories: ['indoor', 'budget', 'romantic'], iconName: 'planet-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '98', text: 'Przejażdżka rowerowa o zachodzie słońca', categories: ['outdoor', 'romantic', 'active'], iconName: 'bicycle-outline', seasons: ['spring', 'summer'], budgetLevel: 'low', location: ['outdoor'] },
  { id: '99', text: 'Wspólne gotowanie ramen', categories: ['food', 'indoor', 'creative'], iconName: 'restaurant-outline', seasons: ['autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '100', text: 'Zwiedzanie starego miasta z przewodnikiem', categories: ['culture', 'outdoor'], iconName: 'compass-outline', seasons: ['spring', 'summer', 'autumn'], budgetLevel: 'medium', location: ['outdoor'] },
  { id: '101', text: 'Lekcja tańca - walc lub tango', categories: ['active', 'romantic', 'culture'], iconName: 'musical-notes-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '102', text: 'Wycieczka do aquaparku', categories: ['active', 'adventure'], iconName: 'water-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '103', text: 'Budowanie bałwana zimą', categories: ['outdoor', 'budget', 'creative'], iconName: 'snow-outline', seasons: ['winter'], budgetLevel: 'low', location: ['outdoor'] },
  { id: '104', text: 'Sesja w fotobudce', categories: ['creative', 'budget'], iconName: 'camera-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '105', text: 'Wieczór z origami', categories: ['creative', 'indoor', 'budget'], iconName: 'shapes-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '106', text: 'Latanie dronem w parku', categories: ['outdoor', 'creative', 'adventure'], iconName: 'airplane-outline', seasons: ['spring', 'summer', 'autumn'], budgetLevel: 'low', location: ['outdoor'] },
  { id: '107', text: 'Wizyta na farmie alpak', categories: ['outdoor', 'adventure'], iconName: 'paw-outline', seasons: ['spring', 'summer', 'autumn'], budgetLevel: 'medium', location: ['outdoor'] },
  { id: '108', text: 'Noc z horrorami i chipsami', categories: ['indoor', 'budget'], iconName: 'skull-outline', seasons: ['autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '109', text: 'Wspólne robienie świec zapachowych', categories: ['creative', 'indoor'], iconName: 'flame-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '110', text: 'Wieczorny rejs po jeziorze', categories: ['outdoor', 'romantic'], iconName: 'boat-outline', seasons: ['spring', 'summer'], budgetLevel: 'medium', location: ['outdoor'] },
  { id: '111', text: 'Kolacja w restauracji z winem', categories: ['food', 'romantic'], iconName: 'wine-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'high', location: ['indoor'] },
  { id: '112', text: 'Wieczór z winem w ulubionej restauracji', categories: ['food', 'romantic'], iconName: 'wine-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '113', text: 'Romantyczna kolacja w domu z winem', categories: ['food', 'romantic', 'indoor'], iconName: 'wine-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '114', text: 'Domowa kolacja przy świecach z winem', categories: ['food', 'romantic', 'indoor'], iconName: 'wine-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '115', text: 'Wspólny masaż w domu', categories: ['romantic', 'indoor', 'budget'], iconName: 'flower-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '116', text: 'Masaż dla dwojga w spa', categories: ['romantic'], iconName: 'flower-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'high', location: ['outdoor'] },
  { id: '117', text: 'Relaksacyjny masaż w salonie', categories: ['romantic'], iconName: 'flower-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['outdoor'] },
  { id: '118', text: 'Występ improwizacji komediowej', categories: ['culture', 'indoor'], iconName: 'happy-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
  { id: '119', text: 'Wieczór na impro w klubie', categories: ['culture', 'indoor'], iconName: 'happy-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'medium', location: ['indoor'] },
  { id: '120', text: 'Wspólne granie w Valheima', categories: ['indoor', 'budget'], iconName: 'game-controller-outline', seasons: ['spring', 'summer', 'autumn', 'winter'], budgetLevel: 'low', location: ['indoor'] },
];

export const SEASON_LABELS: Record<string, string> = {
  spring: 'Wiosna',
  summer: 'Lato',
  autumn: 'Jesień',
  winter: 'Zima',
};

export const BUDGET_LABELS: Record<string, string> = {
  low: 'Niski',
  medium: 'Średni',
  high: 'Wysoki',
};

export const LOCATION_LABELS: Record<string, string> = {
  indoor: 'W domu',
  outdoor: 'Na zewnątrz',
};
