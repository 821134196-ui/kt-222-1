import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TopNav } from '@/components/TopNav';
import { quizQuestions } from '@/data/pavilion';
import { CheckCircle, XCircle, RefreshCw, ArrowRight, Award, BookOpen } from 'lucide-react';

function MatchQuestion({ question, onAnswer, answered, userAnswer }: any) {
  const [selected, setSelected] = useState<string[]>(userAnswer || []);

  const toggle = (id: string) => {
    if (answered) return;
    const next = selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id];
    setSelected(next);
    if (next.length > 0) onAnswer(next);
  };

  const isCorrect = (id: string) => question.answer.includes(id);
  const isUserSelectedCorrect = (id: string) => selected.includes(id) && isCorrect(id);
  const isUserSelectedWrong = (id: string) => selected.includes(id) && !isCorrect(id);

  return (
    <div className="space-y-3">
      <p
        className="text-[#3A2410] text-lg leading-relaxed"
        style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif' }}
      >
        {question.question}
        <span className="text-[#8B5A2B] text-sm ml-2">（多选）</span>
      </p>
      <div className="grid grid-cols-2 gap-3">
        {question.options.map((opt: any) => {
          let bg = 'linear-gradient(180deg, #F5EFE0, #E8D5B7)';
          let border = '#C8A878';
          let color = '#3A2410';
          if (answered) {
            if (isUserSelectedCorrect(opt.id) || (!selected.includes(opt.id) && isCorrect(opt.id))) {
              bg = 'linear-gradient(180deg, #D4F5D4, #A8E0A8)';
              border = '#5A8B5A';
            } else if (isUserSelectedWrong(opt.id)) {
              bg = 'linear-gradient(180deg, #F5D4D4, #E0A8A8)';
              border = '#8B5A5A';
            }
          } else if (selected.includes(opt.id)) {
            bg = 'linear-gradient(180deg, #FFE8B8, #F5D58A)';
            border = '#B38B3A';
          }
          return (
            <button
              key={opt.id}
              onClick={() => toggle(opt.id)}
              className="p-4 rounded-lg text-left transition-all border hover:brightness-95"
              style={{ background: bg, borderColor: border, color }}
            >
              <div
                className="text-sm"
                style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif' }}
              >
                {opt.label}
              </div>
              {answered && (
                <div className="mt-1 flex items-center gap-1 text-xs">
                  {isCorrect(opt.id) ? (
                    <span className="text-[#3A7B3A] flex items-center gap-0.5">
                      <CheckCircle size={12} /> 正确
                    </span>
                  ) : selected.includes(opt.id) ? (
                    <span className="text-[#8B3A3A] flex items-center gap-0.5">
                      <XCircle size={12} /> 错误
                    </span>
                  ) : null}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function OrderQuestion({ question, onAnswer, answered, userAnswer }: any) {
  const [order, setOrder] = useState<string[]>(userAnswer && userAnswer.length ? userAnswer : [...question.options].sort(() => Math.random() - 0.5).map((o: any) => o.id));

  const move = (idx: number, dir: -1 | 1) => {
    if (answered) return;
    const newIdx = idx + dir;
    if (newIdx < 0 || newIdx >= order.length) return;
    const next = [...order];
    [next[idx], next[newIdx]] = [next[newIdx], next[idx]];
    setOrder(next);
    onAnswer(next);
  };

  return (
    <div className="space-y-3">
      <p
        className="text-[#3A2410] text-lg leading-relaxed"
        style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif' }}
      >
        {question.question}
        <span className="text-[#8B5A2B] text-sm ml-2">（通过↑↓调整顺序）</span>
      </p>
      <div className="space-y-2">
        {order.map((id: string, idx: number) => {
          const opt = question.options.find((o: any) => o.id === id);
          const correctPos = question.answer.indexOf(id);
          const isRightPlace = answered && correctPos === idx;
          const isWrongPlace = answered && correctPos !== idx;
          let bg = 'linear-gradient(180deg, #F5EFE0, #E8D5B7)';
          let border = '#C8A878';
          if (answered) {
            if (isRightPlace) { bg = 'linear-gradient(180deg, #D4F5D4, #A8E0A8)'; border = '#5A8B5A'; }
            else if (isWrongPlace) { bg = 'linear-gradient(180deg, #F5D4D4, #E0A8A8)'; border = '#8B5A5A'; }
          }
          return (
            <div
              key={id}
              className="flex items-center gap-3 p-3 rounded-lg border transition-all"
              style={{ background: bg, borderColor: border }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                style={{
                  background: answered
                    ? isRightPlace ? '#3A7B3A' : isWrongPlace ? '#8B3A3A' : '#8B5A2B'
                    : '#8B5A2B',
                  color: '#F5EFE0'
                }}
              >
                {idx + 1}
              </div>
              <div
                className="flex-1 text-[#3A2410]"
                style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif' }}
              >
                {opt?.label}
              </div>
              {!answered && (
                <div className="flex flex-col gap-0.5">
                  <button
                    onClick={() => move(idx, -1)}
                    className="w-6 h-5 rounded text-xs flex items-center justify-center"
                    style={{ background: '#8B5A2B', color: '#F5EFE0' }}
                  >
                    ↑
                  </button>
                  <button
                    onClick={() => move(idx, 1)}
                    className="w-6 h-5 rounded text-xs flex items-center justify-center"
                    style={{ background: '#8B5A2B', color: '#F5EFE0' }}
                  >
                    ↓
                  </button>
                </div>
              )}
              {answered && (
                <div className="text-xs text-[#8B5A2B]">
                  正确位置：第{correctPos + 1}位
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function QuizView() {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [answered, setAnswered] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const q = quizQuestions[idx];
  const userAnswer = answers[q.id] || [];

  const checkCorrect = (qid: string, ans: string[]) => {
    const qq = quizQuestions.find((x) => x.id === qid);
    if (!qq) return false;
    if (ans.length !== qq.answer.length) return false;
    return qq.answer.every((a) => ans.includes(a));
  };

  const score = quizQuestions.filter((qq) => answers[qq.id] && checkCorrect(qq.id, answers[qq.id])).length;

  const handleNext = () => {
    if (idx < quizQuestions.length - 1) {
      setIdx(idx + 1);
      setAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setIdx(0);
    setAnswers({});
    setAnswered(false);
    setShowResult(false);
  };

  return (
    <div className="relative w-full h-screen overflow-auto" style={{ background: 'linear-gradient(180deg, #1A0F05 0%, #0D0805 100%)' }}>
      <TopNav />

      <div className="pt-20 pb-12 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #B33A3A, #8B2A2A)' }}
              >
                <BookOpen size={24} className="text-[#FFE066]" />
              </div>
              <h1
                className="text-[#F5EFE0] font-bold text-3xl tracking-wider"
                style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif' }}
              >
                古建筑知识测验
              </h1>
            </div>
            <p className="text-[#B8935A]">检验你对中国古建筑木结构的了解</p>
          </div>

          {!showResult ? (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="rounded-2xl p-8 shadow-2xl"
              style={{
                background: 'linear-gradient(180deg, #FBF3E0 0%, #F0E0C0 100%)',
                border: '2px solid #8B5A2B'
              }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <span
                    className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: '#B33A3A', color: '#F5EFE0' }}
                  >
                    {idx + 1}
                  </span>
                  <span className="text-[#8B5A2B] text-sm">
                    / {quizQuestions.length}
                    <span className="ml-2">
                      {q.type === 'match' ? '匹配题' : '排序题'}
                    </span>
                  </span>
                </div>
                <div className="text-[#8B5A2B] text-sm">
                  已得 <span className="font-bold text-[#B33A3A]">{score}</span> 分
                </div>
              </div>

              {q.type === 'match' ? (
                <MatchQuestion
                  question={q}
                  answered={answered}
                  userAnswer={userAnswer}
                  onAnswer={(ans: string[]) => setAnswers({ ...answers, [q.id]: ans })}
                />
              ) : (
                <OrderQuestion
                  question={q}
                  answered={answered}
                  userAnswer={userAnswer}
                  onAnswer={(ans: string[]) => setAnswers({ ...answers, [q.id]: ans })}
                />
              )}

              <AnimatePresence>
                {answered && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-6 p-4 rounded-lg"
                    style={{ background: '#FFF8EC', border: '1px dashed #B8935A' }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      {checkCorrect(q.id, userAnswer) ? (
                        <CheckCircle size={18} className="text-[#3A7B3A]" />
                      ) : (
                        <XCircle size={18} className="text-[#8B3A3A]" />
                      )}
                      <span className="font-bold" style={{
                        color: checkCorrect(q.id, userAnswer) ? '#3A7B3A' : '#8B3A3A',
                        fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif'
                      }}>
                        {checkCorrect(q.id, userAnswer) ? '回答正确！' : '回答有误'}
                      </span>
                    </div>
                    <p
                      className="text-sm text-[#5C3A21] leading-relaxed"
                      style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif' }}
                    >
                      解析：{q.explanation}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex justify-end mt-6 gap-3">
                {!answered ? (
                  <button
                    onClick={() => setAnswered(true)}
                    disabled={!userAnswer || userAnswer.length === 0}
                    className="px-5 py-2.5 rounded-lg font-semibold transition-all disabled:opacity-50"
                    style={{
                      background: 'linear-gradient(180deg, #B33A3A, #8B2A2A)',
                      color: '#F5EFE0'
                    }}
                  >
                    确认答案
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="px-5 py-2.5 rounded-lg font-semibold flex items-center gap-1.5 transition-all"
                    style={{
                      background: 'linear-gradient(180deg, #5C3A21, #3A2410)',
                      color: '#F5EFE0'
                    }}
                  >
                    {idx < quizQuestions.length - 1 ? '下一题' : '查看成绩'}
                    <ArrowRight size={16} />
                  </button>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl p-10 text-center shadow-2xl"
              style={{
                background: 'linear-gradient(180deg, #FBF3E0 0%, #F0E0C0 100%)',
                border: '2px solid #8B5A2B'
              }}
            >
              <div
                className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center"
                style={{
                  background: score === quizQuestions.length
                    ? 'linear-gradient(135deg, #D4A04A, #8B6B2A)'
                    : score >= quizQuestions.length / 2
                      ? 'linear-gradient(135deg, #B33A3A, #8B2A2A)'
                      : 'linear-gradient(135deg, #5C3A21, #3A2410)'
                }}
              >
                <Award size={36} className="text-[#FFE066]" />
              </div>
              <h2
                className="text-3xl font-bold mb-2"
                style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif', color: '#3A2410' }}
              >
                测验完成
              </h2>
              <p className="text-[#8B5A2B] mb-6">你答对了 {score} / {quizQuestions.length} 题</p>

              <div className="text-5xl font-bold mb-4" style={{
                fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif',
                color: score === quizQuestions.length ? '#D4A04A' : '#B33A3A'
              }}>
                {Math.round((score / quizQuestions.length) * 100)} 分
              </div>

              <p
                className="text-[#5C3A21] mb-8"
                style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif' }}
              >
                {score === quizQuestions.length
                  ? '太棒了！你对古建筑木结构的造诣堪称"当代营造都料"！'
                  : score >= quizQuestions.length / 2
                    ? '不错！再接再厉，深入研习《营造法式》可更上一层楼。'
                    : '任重道远，多逛逛"主视图"拆解看看构件细节吧~'}
              </p>

              <button
                onClick={handleReset}
                className="px-6 py-3 rounded-lg font-semibold flex items-center gap-2 mx-auto transition-all"
                style={{
                  background: 'linear-gradient(180deg, #B33A3A, #8B2A2A)',
                  color: '#F5EFE0'
                }}
              >
                <RefreshCw size={16} />
                重新测验
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
