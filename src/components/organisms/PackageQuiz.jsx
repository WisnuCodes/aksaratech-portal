import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Clock, RotateCcw } from "../atoms/StudioIcons";
import { formatRupiah, formatWorkdays } from "../../utils/displayFormat";
import { quizBudgets, quizGoals, recommendPackage } from "../../utils/packageQuiz";
import "./package-quiz.css";

const questions = ["Apa tujuan proyek Anda?", "Mana yang paling Anda butuhkan?", "Berapa anggaran Anda?"];

function Result({ need, budget, onSelectPackage }) {
  const navigate = useNavigate();
  const { pkg, ideal } = recommendPackage(need, budget);
  return (
    <div className="quiz-result">
      <p>{pkg.summary}</p>
      <p className="quiz-facts">
        <strong>{formatRupiah(pkg.minPrice)}</strong>
        <span><Clock size={17}/>{formatWorkdays(pkg.minDays, pkg.maxDays)}</span>
      </p>
      {pkg !== ideal && <p className="quiz-note">
        Kebutuhan Anda paling cocok dengan <Link to={"/paket/" + ideal.id}>{ideal.shortName}</Link> seharga {formatRupiah(ideal.minPrice)}.
        {" "}{pkg.shortName} adalah pilihan terdekat dalam anggaran Anda, dengan fitur yang lebih sederhana.
      </p>}
      <div className="quiz-actions">
        <button type="button" data-action="primary" onClick={() => {onSelectPackage?.(pkg.id); navigate("/pesan")}}>
          Isi kebutuhan <ArrowUpRight size={18}/>
        </button>
        <Link data-action="secondary" to={"/simulasi?paket=" + pkg.id}>Hitung biaya</Link>
        <Link to={"/paket/" + pkg.id}>Rincian paket</Link>
      </div>
    </div>
  );
}

export default function PackageQuiz({ onSelectPackage }) {
  const [answers, setAnswers] = useState([]);
  const heading = useRef(null);
  const moved = useRef(false);
  const step = answers.length;
  const [goalId, need, budget] = answers;
  const goal = quizGoals.find(item => item.id === goalId);

  useEffect(() => {
    if (moved.current) heading.current.focus({ preventScroll: true });
  }, [step]);

  function answer(next) {
    moved.current = true;
    setAnswers(next);
  }

  const options = [
    () => quizGoals.map(item => [item.id, item.label]),
    () => goal.needs,
    () => [...quizBudgets(goalId).map(amount => [amount, "Sampai " + formatRupiah(amount)]), [null, "Belum menentukan"]]
  ][step]?.();

  return (
    <section id="kuis-paket" className="package-quiz" aria-labelledby="judul-kuis">
      <div className="quiz-intro">
        <h3 id="judul-kuis">Paket mana yang cocok?</h3>
        <p>Jawab tiga pertanyaan singkat untuk mendapat satu rekomendasi.</p>
        <div className="quiz-progress" aria-hidden="true">{questions.map((text, i) => <i key={text} data-done={i < step}/>)}</div>
      </div>
      <div className="quiz-panel" key={step}>
        <h4 ref={heading} tabIndex={-1}>
          {options ? <><small>Pertanyaan {step + 1} dari 3</small>{questions[step]}</>
            : <><small>Rekomendasi untuk Anda</small>{recommendPackage(need, budget).pkg.shortName}</>}
        </h4>
        {options ? <div className="quiz-options" role="group" aria-label={questions[step]}>
          {options.map(([value, label]) =>
            <button key={label} type="button" onClick={() => answer([...answers, value])}>{label}</button>)}
        </div> : <Result need={need} budget={budget} onSelectPackage={onSelectPackage}/>}
        {step > 0 && <div className="quiz-nav">
          <button type="button" onClick={() => answer(answers.slice(0, -1))}><ArrowLeft size={17}/>Kembali</button>
          {!options && <button type="button" onClick={() => answer([])}><RotateCcw size={16}/>Ulangi</button>}
        </div>}
      </div>
    </section>
  );
}
