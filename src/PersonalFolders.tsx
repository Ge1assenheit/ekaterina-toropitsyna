import './personal-folders.css';

const wardrobe = './assets/wardrobe/';
const looks = [
  ['original', 'Исходная кофта'],
  ['draped', 'Чёрный топ'],
  ['polo', 'Красное поло'],
  ['tech', 'Киберкостюм'],
  ['satin', 'Атласный топ'],
  ['tee', 'Белая футболка'],
  ['hoodie', 'Худи'],
  ['red-dress', 'Красное платье'],
] as const;

export const outfits = looks.map(([id, name]) => ({
  id, name,
  portrait: id === 'original' ? './assets/avatar-neiroochki-repaired.png' : wardrobe + id + '.webp',
  swatch: wardrobe + id + '-swatch.webp',
}));
export type Outfit = typeof outfits[number];

export function Wardrobe({ selected, choose }: { selected: Outfit; choose: (look: Outfit) => void }) {
  return <div className="wardrobe">
    <div className="wardrobe-mirror">
      <img src={selected.portrait} alt={'Екатерина — ' + selected.name} width="1254" height="1254" />
    </div>
    <div className="outfit-palette" role="group" aria-label="Наряды">
      {outfits.map(look => <button key={look.id} type="button" className="outfit-choice"
        aria-pressed={look === selected} onClick={() => choose(look)}>
        <img src={look.swatch} alt="" width="220" height="110" />
        <span>{look.name}</span>
        {look === selected && <b aria-hidden="true">✓</b>}
      </button>)}
    </div>
  </div>;
}

export function WhiskyAlbum() {
  return <div className="whisky-photos">
    <figure>
      <img src="./assets/whisky/yawn.jpg" width="960" height="1280" alt="Виски зевает на пушистом белом пледе" />
      <figcaption>Привет от моей кошки!</figcaption>
    </figure>
    <figure>
      <img src="./assets/whisky/rest.jpg" width="960" height="1280" alt="Виски лежит на спине и смотрит в камеру" />
      <figcaption>Это ориентал. Её зовут Виски</figcaption>
    </figure>
  </div>;
}
