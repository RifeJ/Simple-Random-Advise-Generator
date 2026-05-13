import React from "react";
import { useState } from "react";

const adviceData = [
  { id: 1, text: "Bugungi ishni ertaga qo'yma." },
  { id: 2, text: "Dasturlashni o'rganishda eng muhimi — sabr va praktika." },
  { id: 3, text: "Xato qilishdan qo'rqma, xato qilmaslikdan qo'rq." },
  { id: 4, text: "O'z vaqtingni ijtimoiy tarmoqlarga bekorga sarflama." },
  { id: 5, text: "Har kuni kamida 15 sahifa kitob o'qishni odat qil." },
  { id: 6, text: "Kodni yozishdan oldin, uni qog'ozda rejalashtirib ol." },
  { id: 7, text: "Sog'lom tana — sog'lom aql. Sport bilan shug'ullan!" },
  { id: 8, text: "Agar kod ishlamasa, asabiylashma, shunchaki tanaffus qil." },
  { id: 9, text: "Eng yaxshi sarmoya — bu bilimga tikilgan sarmoyadir." },
  {
    id: 10,
    text: "Doim o'zingdan kuchliroq dasturchilar bilan muloqotda bo'.",
  },
  { id: 11, text: "Kattalarga hurmatda, kichiklarga izzatda bo'." },
  { id: 12, text: "Muvaffaqiyat kaliti — bu intizom, motivatsiya emas." },
];

function App() {
  const [advise, useAdvise] = useState(adviceData[0]);

  const Random = () => {
    let random = Math.floor(Math.random(0) * adviceData.length);
    console.log(random);
    useAdvise(adviceData[random]);
  };

  return (
    <div className="bg-[#1F2632] h-screen flex justify-center items-center relative shadow-4xl">
      <div className="bg-[#323A49] w-120 h-87.5  rounded-xl flex flex-col items-center">
        <h2 className="text-[#4BF9A8] text-xl text-center font-bold pt-3!">
          #{advise.id}
        </h2>
        <p className="max-w-100 text-center pt-25! text-[#CEE0D4] text-3xl font-bold">
          “{advise.text}”
        </p>
        <button
          className="bg-[#4BF9A8] p-3! rounded-[100px] cursor-pointer absolute top-127.5 "
          onClick={Random}>
          <img
            src="https://advicegeneratorapp.vercel.app/images/icon-dice.svg"
            width={30}
            height={30}
            alt="dice"
          />
        </button>
      </div>
    </div>
  );
}

export default App;
