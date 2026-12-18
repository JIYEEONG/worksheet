import React from "react";

import {
  BarbellIcon,
  BaseballIcon,
  BedIcon,
  BellIcon,
  BookOpenIcon,
  BreadIcon,
  ButterflyIcon,
  CarIcon,
  CardsIcon,
  CarrotIcon,
  CatIcon,
  ClockIcon,
  CookingPotIcon,
  CouchIcon,
  DoorIcon,
  EggIcon,
  EnvelopeIcon,
  EnvelopeOpenIcon,
  FishIcon,
  FlagIcon,
  FlameIcon,
  FlowerIcon,
  ForkKnifeIcon,
  GiftIcon,
  HandPalmIcon,
  HouseIcon,
  KeyIcon,
  LeafIcon,
  MailboxIcon,
  MoonStarsIcon,
  MountainsIcon,
  MusicNotesIcon,
  NeedleIcon,
  NotePencilIcon,
  PackageIcon,
  PaintBrushIcon,
  PaperPlaneTiltIcon,
  PencilIcon,
  PersonSimpleWalkIcon,
  RabbitIcon,
  RulerIcon,
  ScissorsIcon,
  SneakerIcon,
  StarIcon,
  SunIcon,
  TowelIcon,
  TreeIcon,
  WavesIcon,
} from "./icons.jsx";
import {
  picnicItems,
  tofu,
  apple,
  milk,
  onion,
  umbrella,
  basket,
  mirror,
  raincoat,
} from "./pictures.jsx";
const itemImages = {
  우산: umbrella,
  우비: raincoat,
  장바구니: basket,
  손거울: mirror,
  사과: apple,
  양파: onion,
  두부: tofu,
  우유: milk,
  ...Object.fromEntries(picnicItems.map(([C, I]) => [I, C])),
};
const itemIcons = {
  색연필: PencilIcon,
  냄비: CookingPotIcon,
  우편함: MailboxIcon,
  잎: LeafIcon,
  편지: EnvelopeIcon,
  펜: PencilIcon,
  시계: ClockIcon,
  종: BellIcon,
  열쇠: KeyIcon,
  가위: ScissorsIcon,
  우체통: MailboxIcon,
  꽃: FlowerIcon,
  책: BookOpenIcon,
  집: HouseIcon,
  당근: CarrotIcon,
  자동차: CarIcon,
  차: CarIcon,
  깃발: FlagIcon,
  나무: TreeIcon,
  나뭇잎: LeafIcon,
  나비: ButterflyIcon,
  빵: BreadIcon,
  공: BaseballIcon,
  바늘: NeedleIcon,
  붓: PaintBrushIcon,
  자: RulerIcon,
  거실: CouchIcon,
  침실: BedIcon,
  주방: CookingPotIcon,
  식사: ForkKnifeIcon,
  달걀: EggIcon,
  신발: SneakerIcon,
  물고기: FishIcon,
  고양이: CatIcon,
  토끼: RabbitIcon,
  문: DoorIcon,
  현관: DoorIcon,
  강: WavesIcon,
  산: MountainsIcon,
  띠두르기: GiftIcon,
  뚜껑닫기: PackageIcon,
  봉투: EnvelopeIcon,
  봉투봉하기: EnvelopeIcon,
  편지넣기: EnvelopeOpenIcon,
  운동: BarbellIcon,
  노래: MusicNotesIcon,
  산책: PersonSimpleWalkIcon,
  그림고르기: CardsIcon,
  밤하늘: MoonStarsIcon,
  장갑: HandPalmIcon,
  별: StarIcon,
  독서: BookOpenIcon,
  종이접기: PaperPlaneTiltIcon,
  다른일: NotePencilIcon,
  연필: PencilIcon,
  수건: TowelIcon,
  양초: FlameIcon,
  해: SunIcon,
  달: MoonStarsIcon,
  한낮: SunIcon,
};
const Dl = (C) =>
  [
    "나뭇잎",
    "나무",
    "산",
    "산책",
    "고양이",
    "침실",
    "거실",
    "집",
    "그림고르기",
  ].includes(C)
    ? "#087762"
    : [
          "별",
          "해",
          "열쇠",
          "종",
          "빵",
          "당근",
          "연필",
          "한낮",
          "양초",
          "달걀",
          "나비",
        ].includes(C)
      ? "#c27610"
      : [
            "꽃",
            "깃발",
            "자동차",
            "차",
            "띠두르기",
            "우체통",
            "음악",
            "봉투",
          ].includes(C)
        ? "#c44555"
        : "#285e90";
const th = {
  양말: "M38 11H75V60Q75 68 67 74L37 90Q15 97 12 78Q10 69 21 62L38 52Z",
  옷: "M35 14Q50 33 65 14L94 35L80 51L71 46V88H29V46L20 51L6 35Z",
  장갑: "M24 80L7 55Q4 42 15 44L23 53V27Q25 19 34 25V15Q39 6 46 14V10Q53 3 59 12V20Q69 12 72 23V40Q81 30 84 42V60Q83 72 70 80V90H24Z",
  컵: "M15 19H73V75Q73 84 65 84H23Q15 84 15 75Z",
  접시: "M10 50A40 40 0 1 0 90 50A40 40 0 1 0 10 50Z",
  모자: "M6 74L10 63L20 60Q20 17 50 17Q80 17 80 60L90 63L94 74Z",
};
function ObjectDrawing({ name, alt }) {
  let w = React.useId().replace(/:/g, ""),
    M = name[0],
    G = name.slice(1),
    h = alt ? "#a24b31" : "#24547c";
  return (
    <svg viewBox="0 0 100 100">
      <defs>
        <pattern id={w} height="18" width="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill={alt ? "#ffeac9" : "#d3edf9"} />
          {M === "점" ? (
            <circle cx="9" cy="9" r="4.3" fill={h} />
          ) : M === "줄" ? (
            <rect width="18" height="7" fill={h} />
          ) : null}
        </pattern>
      </defs>
      <g stroke={h} strokeWidth="3.5" strokeLinejoin="round">
        {G === "컵" && (
          <path
            d="M70 30Q102 28 91 56Q88 66 70 64"
            strokeWidth="6"
            fill="none"
          />
        )}
        <path d={th[G]} fill={"url(#" + w + ")"} />
        {G === "양말" && <path d="M38 20H75" />}
      </g>
    </svg>
  );
}
const gw = {
  높음: "M0 22H100",
  낮음: "M0 78H100",
  내리막: "M0 22L100 78",
  오르막: "M0 78L100 22",
};
function SymbolPath({ n: item }) {
  if (gw[item])
    return <path d={gw[item]} stroke="#005b64" strokeWidth="10" fill="none" />;
  switch (item) {
    case "원":
      return <circle cx="50" cy="50" r="36" fill="#447cc0" />;
    case "하트":
      return (
        <path
          fill="#ce3f54"
          d="M50 88Q-16 45 16 20Q35 9 50 30Q68 9 84 20Q116 45 50 88"
        />
      );
    case "세모":
      return <path d="M50 10L94 87H6Z" fill="#088678" />;
    case "네모":
      return (
        <rect x="14" y="14" width="72" height="72" fill="#7758ad" rx="4" />
      );
    case "마름모":
      return <path d="M50 4L96 50L50 96L4 50Z" fill="#b56428" />;
    case "숟가락":
      return (
        <g
          transform="rotate(30,50,50)"
          fill="#7994aa"
          stroke="#244766"
          strokeWidth="3"
        >
          <rect x="45" y="34" width="10" height="60" rx="5" />
          <ellipse cx="50" cy="27" rx="17" ry="22" />
        </g>
      );
    case "단추":
      return (
        <React.Fragment>
          <circle
            cx="50"
            cy="50"
            r="38"
            fill="#c65948"
            stroke="#8c3736"
            strokeWidth="4"
          />
          {[38, 62].map((I) =>
            [38, 62].map((w) => (
              <circle key={I * 100 + w} cx={I} cy={w} r="6" fill="white" />
            )),
          )}
        </React.Fragment>
      );
    case "빗":
      return (
        <g
          transform="rotate(-25,50,50)"
          stroke="#934614"
          strokeWidth="5"
          strokeLinecap="round"
        >
          <path d="M10 36H90" strokeWidth="12" />
          {Array.from(
            {
              length: 11,
            },
            (I, w) => (
              <path key={w} d={"M" + (10 + 5 * w) + " 36v30"} />
            ),
          )}
        </g>
      );
    case "배":
      return (
        <React.Fragment>
          <path
            d="M50 26Q52 12 60 8"
            fill="none"
            stroke="#74401d"
            strokeWidth="6"
          />
          <path d="M53 20Q75 24 79 8Q58 4 53 20" fill="#38884b" />
          <circle cx="50" cy="57" r="34" fill="#e7b540" />
          <path
            d="M22 54Q24 39 34 37"
            fill="none"
            stroke="#fff1ac"
            strokeWidth="5"
          />
        </React.Fragment>
      );
    case "해돋이":
    case "해질녘":
      return (
        <React.Fragment>
          <rect
            x="4"
            y="8"
            width="92"
            height="83"
            rx="9"
            fill={item === "해돋이" ? "#cce5f8" : "#f4ad84"}
          />
          <circle cx="50" cy="65" r="25" fill="#e35624" />
          <path d="M5 65H95V86H5Z" fill="#447598" />
        </React.Fragment>
      );
    case "받기":
    case "건네기":
      return (
        <g transform={item === "받기" ? "translate(100 0) scale(-1 1)" : ""}>
          <circle cx="30" cy="23" r="14" fill="#bc754b" />
          <path
            d="M12 87V46Q30 33 46 47V87"
            fill={item === "받기" ? "#e7a035" : "#177677"}
          />
          <path
            d="M32 51L56 66H87"
            fill="none"
            stroke="#ab633f"
            strokeWidth="10"
          />
          {item === "건네기" && (
            <rect
              x="57"
              y="35"
              width="40"
              height="28"
              fill="#d9eaf7"
              stroke="#395678"
              strokeWidth="3"
            />
          )}
        </g>
      );
    case "감자":
      return (
        <React.Fragment>
          <path
            d="M14 71Q0 17 62 19Q100 20 86 67Q43 97 14 71"
            fill="#dba453"
            stroke="#ac6a26"
            strokeWidth="3"
          />
          <path
            stroke="#ab6e2e"
            strokeWidth="6"
            strokeLinecap="round"
            d="M33 48h1M62 34h1M55 66h1"
          />
        </React.Fragment>
      );
    case "포도":
      return (
        <React.Fragment>
          {[0, 1, 2, 3].map((I) =>
            Array.from(
              {
                length: 4 - I,
              },
              (w, M) => (
                <circle
                  key={I + "-" + M}
                  cx={20 + I * 10 + M * 20}
                  cy={27 + I * 17}
                  r="11"
                  fill="#774694"
                  stroke="white"
                />
              ),
            ),
          )}
          <path d="M49 22Q53 3 73 9Q70 23 49 22" fill="#408a37" />
        </React.Fragment>
      );
    case "바나나":
      return (
        <path
          d="M10 65Q75 90 75 10H84Q109 113 10 74Z"
          fill="#ffd550"
          stroke="#97651a"
          strokeWidth="3"
        />
      );
    case "비누":
      return (
        <React.Fragment>
          <rect
            x="10"
            y="38"
            rx="16"
            width="80"
            height="40"
            fill="#e8a4ad"
            stroke="#ab4a69"
            strokeWidth="4"
          />
          <circle cx="64" cy="20" r="12" fill="#a8daee" />
          <circle cx="36" cy="26" r="7" fill="#71bbdb" />
        </React.Fragment>
      );
    case "병":
      return (
        <path
          d="M38 10H62V31L74 43V90H26V43L38 31Z"
          fill="#5ab097"
          stroke="#216353"
          strokeWidth="5"
        />
      );
    case "프라이팬":
      return (
        <React.Fragment>
          <path d="M55 50L90 16" stroke="#725032" strokeWidth="12" />
          <circle
            cx="39"
            cy="58"
            r="31"
            fill="#43566e"
            stroke="#203650"
            strokeWidth="5"
          />
        </React.Fragment>
      );
    case "곰":
      return (
        <React.Fragment>
          <g fill="#ae7141">
            <circle cx="23" cy="26" r="14" />
            <circle cx="77" cy="26" r="14" />
            <ellipse cx="50" cy="55" rx="38" ry="34" />
          </g>
          <ellipse cx="50" cy="68" rx="19" ry="13" fill="#f6d9a6" />
          <g fill="#382b2c">
            <circle cx="35" cy="48" r="4" />
            <circle cx="65" cy="48" r="4" />
            <ellipse cx="50" cy="62" rx="7" ry="4" />
          </g>
        </React.Fragment>
      );
    case "오이":
    case "배추":
      return (
        <g transform="rotate(30 50 50)">
          <rect
            x={item === "오이" ? 37 : 23}
            y="7"
            width={item === "오이" ? 26 : 54}
            height="86"
            rx="23"
            fill={item === "오이" ? "#267a43" : "#8fb943"}
          />
          <path
            d={
              item === "오이"
                ? "M45 24V68"
                : "M50 90V24M50 77L30 42M50 77L70 42"
            }
            stroke="#d7eeaa"
            strokeWidth="6"
          />
        </g>
      );
    case "선물넣기":
      return (
        <React.Fragment>
          <path d="M16 49H84V90H16Z" fill="#bd8141" />
          <path d="M16 49L4 65H40L50 49L60 65H96L84 49" fill="#ecc28b" />
          <rect x="33" y="8" width="34" height="29" fill="#cc5050" />
          <path d="M50 7V38M33 18H67" stroke="#ffd67f" strokeWidth="6" />
        </React.Fragment>
      );
    case "호루라기":
      return (
        <React.Fragment>
          <path d="M12 31H90V52H63A26 26 0 1 1 12 31" fill="#b83944" />
          <circle cx="36" cy="52" r="11" fill="white" />
          <path d="M43 17L50 7M23 15L20 6" stroke="#325671" strokeWidth="4" />
        </React.Fragment>
      );
    default:
      return (
        <React.Fragment>
          <text x="50" y="60" textAnchor="middle" fontSize="23">
            {item}
          </text>
        </React.Fragment>
      );
  }
}
function Illustration({ n: item, alt = false }) {
  const ItemIcon = itemIcons[item];
  return itemImages[item] ? (
    <img alt="" src={itemImages[item]} />
  ) : item.startsWith("X") ? (
    <React.Fragment>
      <Illustration n={item.slice(1)} />
      <svg viewBox="0 0 100 100" className="overx">
        <path d="M10 10L90 90M10 90L90 10" stroke="white" strokeWidth="14" />
        <path d="M10 10L90 90M10 90L90 10" stroke="#172f48" strokeWidth="9" />
      </svg>
    </React.Fragment>
  ) : th[item.slice(1)] && "민점줄".includes(item[0]) ? (
    <ObjectDrawing name={item} alt={alt} />
  ) : ItemIcon ? (
    <ItemIcon
      color={Dl(item)}
      weight={
        ["별", "꽃", "나뭇잎", "깃발"].includes(item) ? "fill" : "duotone"
      }
    />
  ) : /컵|그릇|잔/.test(item) ? (
    <svg viewBox="0 0 100 100">
      <g
        transform={item[0] === "작" ? "translate(22 37) scale(.56)" : ""}
        stroke="#185a75"
        strokeWidth="4"
        fill="#91d1e5"
      >
        {item.includes("그릇") ? (
          <path d="M6 40H94Q90 85 50 85Q10 85 6 40Z" />
        ) : (
          <React.Fragment>
            <path
              d="M68 30Q104 26 90 55Q83 65 70 62"
              fill="none"
              strokeWidth="7"
            />
            <path d="M12 21H72V70Q71 84 57 84H27Q12 84 12 70Z" />
          </React.Fragment>
        )}
      </g>
    </svg>
  ) : (
    <svg viewBox="0 0 100 100">
      <SymbolPath n={item} />
    </svg>
  );
}
export { Illustration };
export const hasIllustration = (n) =>
  ["병", "배", "포도"].includes(n) ||
  Object.hasOwn(itemImages, n) ||
  Object.hasOwn(itemIcons, n) ||
  /컵|그릇|잔/.test(n);
