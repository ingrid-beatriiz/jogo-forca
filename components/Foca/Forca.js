"use client";
import { useState, useEffect } from "react";
import "./Forca.css";

const words = [
  "REACT", "JAVASCRIPT", "NEXTJS", "PYTHON", "PROGRAMACAO",
  "COMPUTADOR", "DESAFIO", "INTERNET", "CONECTAR", "TECNOLOGIA",
  "DESENVOLVEDOR", "CODIGO", "ALGORITMO", "VARIAVEL", "FUNCAO",
  "OBJETO", "ARRAY", "BANCO", "SISTEMA", "FRAMEWORK",
  "COMPILADOR", "SERVIDOR", "CLIENTE", "REDE", "SOFTWARE",
  "HARDWARE", "TELA", "USUARIO", "NAVEGADOR", "COMPONENTE", "UNICAP", "FRONTEND"
];


export default function Forca() {
  const [word, setWord] = useState("");
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [attemptsLeft, setAttemptsLeft] = useState(6);
  const [status, setStatus] = useState("playing");
  const [input, setInput] = useState("");

  useEffect(() => {
    resetGame();
  }, []);

  const resetGame = () => {
    const randomWord = words[Math.floor(Math.random() * words.length)];
    setWord(randomWord);
    setGuessedLetters([]);
    setAttemptsLeft(6);
    setStatus("playing");
    setInput("");
  };

  const handleGuess = () => {
    if (!input) return;
    const letter = input.toUpperCase();
    if (guessedLetters.includes(letter)) {
      setInput("");
      return;
    }
    setGuessedLetters([...guessedLetters, letter]);
    if (!word.includes(letter)) {
      setAttemptsLeft(attemptsLeft - 1);
    }
    setInput("");
  };

  const displayWord = word
    .split("")
    .map((letter) => (guessedLetters.includes(letter) ? letter : "_"))
    .join(" ");

  useEffect(() => {
    if (!guessedLetters.length) return;

    if (displayWord.replace(/\s/g, "") === word) {
      setStatus("won");
    } else if (attemptsLeft <= 0) {
      setStatus("lost");
    }
  }, [guessedLetters, attemptsLeft, displayWord, word]);


  return (
    <div className="container">
      <h1>Jogo da Forca</h1>

      <svg height="250" width="200" className="forca-svg">
        <line x1="20" y1="230" x2="180" y2="230" />
        <line x1="50" y1="230" x2="50" y2="20" />
        <line x1="50" y1="20" x2="150" y2="20" />
        <line x1="150" y1="20" x2="150" y2="50" />

        {attemptsLeft <= 5 && <circle cx="150" cy="70" r="20" />}
        {attemptsLeft <= 4 && <line x1="150" y1="90" x2="150" y2="150" />}
        {attemptsLeft <= 3 && <line x1="150" y1="100" x2="120" y2="130" />}
        {attemptsLeft <= 2 && <line x1="150" y1="100" x2="180" y2="130" />}
        {attemptsLeft <= 1 && <line x1="150" y1="150" x2="120" y2="190" />}
        {attemptsLeft <= 0 && <line x1="150" y1="150" x2="180" y2="190" />}
      </svg>

      <div className="word-display">{displayWord}</div>

      {status === "playing" && (
        <div className="input-area">
          <input
            type="text"
            value={input}
            maxLength={1}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={handleGuess}>Tentar</button>
        </div>
      )}

      <div className="attempts">Tentativas restantes: {attemptsLeft}</div>

      <div className="letters">
        <p>Letras já usadas:</p>
        <div>
          {guessedLetters.map((letter, i) => (
            <span
              key={i}
              className={word.includes(letter) ? "correct" : "wrong"}
            >
              {letter}
            </span>
          ))}
        </div>
      </div>

      {status === "won" && <div className="win">🎉 Parabéns! Você venceu! 🎉</div>}
      {status === "lost" && <div className="lose">😢 Você perdeu! A palavra era: {word}</div>}

      <button onClick={resetGame} className="restart">Reiniciar</button>
    </div>
  );
}