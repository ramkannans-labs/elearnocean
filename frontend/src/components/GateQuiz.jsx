import { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { gateQuestionService } from '../services/api';
import { Target, ChevronLeft, ChevronRight, CheckCircle2, XCircle } from 'lucide-react';

export default function GateQuiz() {
  const [subject, setSubject] = useState('Operating Systems');
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const subjects = ['Operating Systems', 'Computer Networks', 'Data Structures', 'Algorithms', 'DBMS', 'Compiler Design', 'Mathematics'];

  const startMockTest = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await gateQuestionService.getApproved(); // fallback fetch
      const filtered = (res.data || []).filter(q => q.subject === subject);
      const picked = filtered.slice(0, 10);
      if (picked.length === 0) {
        setError('No approved GATE questions available for ' + subject + ' yet.');
        setLoading(false);
        return;
      }
      setQuestions(picked);
      setAnswers({});
      setCurrentIndex(0);
      setResult(null);
      setStarted(true);
    } catch (e) {
      setError('Failed to load GATE questions.');
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = (questionId, value) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const scoreTest = () => {
    let correct = 0, wrong = 0, unattempted = 0, earned = 0, total = 0;
    questions.forEach(q => {
      total += q.marks || 1;
      const user = answers[q.id];
      if (!user || (Array.isArray(user) && user.length === 0)) {
        unattempted++;
        return;
      }
      const correctIndices = q.answerJson ? JSON.parse(q.answerJson) : [];
      let isCorrect = false;
      if (q.questionType === 'MCQ') {
        isCorrect = Array.isArray(user) && user.length === 1 && user[0] === correctIndices[0];
      } else if (q.questionType === 'MSQ') {
        isCorrect = JSON.stringify([...user].sort()) === JSON.stringify([...correctIndices].sort());
      } else if (q.questionType === 'NAT') {
        const tol = q.tolerance || 0;
        isCorrect = Math.abs(Number(user) - Number(q.natAnswer)) <= tol;
      }
      if (isCorrect) {
        correct++;
        earned += q.marks || 1;
      } else {
        wrong++;
        earned -= q.negativeMarks || 0;
      }
    });
    setResult({ correct, wrong, unattempted, earned, total, percentage: total > 0 ? (earned / total) * 100 : 0 });
  };

  const reset = () => {
    setStarted(false);
    setQuestions([]);
    setAnswers({});
    setResult(null);
    setError(null);
  };

  if (!started) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <Target className="text-orange-600" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">GATE Mock Test</h2>
              <p className="text-slate-500 text-sm">Subject-wise practice with MCQ / MSQ / NAT questions</p>
            </div>
          </div>

          <label className="block text-sm font-medium text-slate-700 mb-2">Select Subject</label>
          <select
            value={subject}
            onChange={e => setSubject(e.target.value)}
            className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm mb-6 focus:ring-2 focus:ring-orange-500 outline-none"
          >
            {subjects.map(s => <option key={s} value={s}>{s}</option>)}
          </select>

          {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

          <button
            onClick={startMockTest}
            disabled={loading}
            className="w-full bg-orange-600 text-white font-semibold py-3 rounded-xl hover:bg-orange-700 transition-colors disabled:opacity-50"
          >
            {loading ? 'Loading...' : 'Start Mock Test'}
          </button>
        </div>
      </div>
    );
  }

  if (result) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 text-center">
          <CheckCircle2 className="mx-auto text-green-500 mb-4" size={48} />
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Test Completed</h2>
          <p className="text-4xl font-extrabold text-orange-600 mb-6">{result.percentage.toFixed(1)}%</p>
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="bg-slate-50 rounded-xl p-3">
              <p className="text-xs text-slate-500">Correct</p>
              <p className="text-xl font-bold text-green-600">{result.correct}</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-3">
              <p className="text-xs text-slate-500">Wrong</p>
              <p className="text-xl font-bold text-red-600">{result.wrong}</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-3">
              <p className="text-xs text-slate-500">Unattempted</p>
              <p className="text-xl font-bold text-slate-600">{result.unattempted}</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-3">
              <p className="text-xs text-slate-500">Marks</p>
              <p className="text-xl font-bold text-slate-900">{result.earned.toFixed(1)}/{result.total}</p>
            </div>
          </div>
          <button onClick={reset} className="bg-orange-600 text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-orange-700">
            Take Another Test
          </button>
        </div>
      </div>
    );
  }

  const q = questions[currentIndex];
  const userAns = answers[q.id];

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-slate-500">Question {currentIndex + 1} of {questions.length}</span>
          <span className="text-sm font-medium text-orange-600">{q.questionType} · {q.marks || 1} mark(s)</span>
        </div>
        <p className="text-lg font-medium text-slate-900 mb-6">{q.questionText}</p>

        {q.questionType === 'NAT' ? (
          <input
            type="number"
            value={userAns || ''}
            onChange={e => submitAnswer(q.id, e.target.value)}
            placeholder="Enter numerical answer"
            className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
          />
        ) : (
          <div className="space-y-3">
            {(q.optionsJson ? JSON.parse(q.optionsJson) : []).map((opt, idx) => {
              const selected = Array.isArray(userAns) && userAns.includes(idx);
              return (
                <button
                  key={idx}
                  onClick={() => {
                    if (q.questionType === 'MCQ') {
                      submitAnswer(q.id, [idx]);
                    } else {
                      const prev = Array.isArray(userAns) ? userAns : [];
                      submitAnswer(q.id, selected ? prev.filter(i => i !== idx) : [...prev, idx]);
                    }
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors ${
                    selected ? 'border-orange-500 bg-orange-50 text-orange-700' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="font-medium mr-2">{String.fromCharCode(65 + idx)}.</span> {opt}
                </button>
              );
            })}
          </div>
        )}

        <div className="flex items-center justify-between mt-8">
          <button
            onClick={() => setCurrentIndex(i => Math.max(0, i - 1))}
            disabled={currentIndex === 0}
            className="flex items-center gap-1 text-sm text-slate-600 disabled:opacity-40"
          >
            <ChevronLeft size={16} /> Previous
          </button>
          {currentIndex === questions.length - 1 ? (
            <button
              onClick={scoreTest}
              className="bg-green-600 text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-green-700"
            >
              Submit Test
            </button>
          ) : (
            <button
              onClick={() => setCurrentIndex(i => Math.min(questions.length - 1, i + 1))}
              className="flex items-center gap-1 text-sm text-slate-600"
            >
              Next <ChevronRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
