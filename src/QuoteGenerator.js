import React, { useState, useEffect } from 'react';
import './QuoteGenerator.css';

const QuoteGenerator = () => {
  const [currentQuote, setCurrentQuote] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [usedQuotes, setUsedQuotes] = useState([]);
  const [availableQuotes, setAvailableQuotes] = useState([]);

 
  const judgeQuotes = [
    "Суд должен быть скорым, правым и равным для всех",
    "Закон не знает сословных преступлений, не знает различий по кругу лиц",
    "Правосудие — основа государства",
    "Судья должен быть беспристрастен и независим",
    "Законы изобретены для блага граждан",
    "Судья — уста, произносящие слова закона",
    "Правда и справедливость выше закона",
    "Судья должен слушать обе стороны",
    "Закон суров, но это закон",
    "Справедливость должна быть не только свершившейся, но и видимой",
    "Беззаконие одного — угроза для всех",
    "Судья — слуга закона, а не его господин",
    "Правосудие должно быть доступно каждому",
    "Закон должен защищать слабых от сильных",
    "Судебное решение должно быть мотивированным и обоснованным",
    "Незнание закона не освобождает от ответственности",
    "Судья должен обладать мудростью Соломона",
    "Процессуальные гарантии — основа правосудия",
    "Каждый имеет право на справедливое судебное разбирательство",
    "Презумпция невиновности — краеугольный камень правосудия",
    "Закон есть высшее проявление человеческой мудрости",
    "Судья не должен поддаваться влиянию толпы",
    "Правосудие delayed is justice denied",
    "Законы пишутся для обычных людей",
    "Судья должен быть образцом беспристрастности",
    "Истина рождается в споре",
    "Законность — фундамент правового государства",
    "Никто не может быть судьей в собственном деле",
    "Суд должен быть открытым и гласным",
    "Право на защиту — неотъемлемое право каждого",
    "Судья должен быть хранителем закона",
    "Без правосудия нет порядка в обществе",
    "Закон должен соответствовать справедливости",
    "Судья обязан следовать закону, а не личным убеждениям",
    "Правосудие не должно быть слепым к человеческим страданиям",
    "Каждое дело уникально и требует индивидуального подхода",
    "Судья должен быть терпеливым и внимательным",
    "Закон защищает того, кто бодрствует",
    "Судебная власть — третья власть в государстве",
    "Судья должен быть свободен от политических влияний",
    "Правосудие должно быть одинаковым для богатых и бедных",
    "Слово судьи должно быть весомо и уважаемо",
    "Закон — это рамки, within which society functions",
    "Судья должен обладать не только знаниями, но и мудростью",
    "Без независимости суда нет правового государства",
    "Каждое решение суда должно быть основано на доказательствах",
    "Судья — арбитр в споре между гражданами и государством",
    "Правосудие должно восстанавливать нарушенные права",
    "Закон должен быть стабильным и предсказуемым",
    "Судья должен помнить, что решает судьбы людей",
    "Судебная ошибка хуже преступления",
    "Право сильного не должно заменять силу права",
    "Судья должен быть честным перед собой и законом",
    "Законодатель должен думать как философ, а судить как мудрец",
    "Без уважения к суду нет уважения к закону",
    "Судья должен быть храбрым в принятии решений",
    "Правосудие не должно быть быстрым, но должно быть верным",
    "Закон — это совесть общества",
    "Судья должен видеть человека за делом",
    "Судебная система — барометр демократии",
    "Каждое слово в приговоре должно быть взвешено",
    "Судья не должен бояться критики",
    "Закон должен быть ясным и понятным",
    "Правосудие должно быть милосердным, но справедливым",
    "Судья — последняя надежда на справедливость",
    "Без законности нет свободы",
    "Суд должен воспитывать уважение к праву",
    "Закон силен тогда, когда сильна власть его исполнения",
    "Судья должен быть примером для общества",
    "Правосудие должно быть доступным и эффективным",
    "Закон не имеет обратной силы",
    "Судья должен уметь слушать и слышать",
    "Судебное решение должно исполняться добровольно",
    "Права одного человека заканчиваются там, где начинаются права другого",
    "Судья должен быть образованным и эрудированным",
    "Закон защищает тех, кто знает свои права",
    "Судебная власть должна быть отделена от исполнительной",
    "Судья должен быть скромным в жизни и твердым в решениях",
    "Правосудие должно быть бесплатным для неимущих",
    "Закон должен развиваться вместе с обществом",
    "Судья не должен торопиться с выводами",
    "Судебная система — гарант конституционных прав",
    "Каждое дело должно рассматриваться тщательно",
    "Судья должен уважать достоинство каждого человека",
    "Закон должен быть инструментом справедливости, а не мести"
  ];

  
  useEffect(() => {
    setAvailableQuotes([...judgeQuotes]);
  }, []);

  const generateRandomQuote = () => {
    if (availableQuotes.length === 0) {
      
      resetQuotes();
      return;
    }

    setIsLoading(true);
    
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * availableQuotes.length);
      const newQuote = availableQuotes[randomIndex];
      
      setCurrentQuote(newQuote);
      

      setUsedQuotes(prev => [...prev, newQuote]);
      setAvailableQuotes(prev => prev.filter((_, index) => index !== randomIndex));
      
      setIsLoading(false);
    }, 500);
  };

  const resetQuotes = () => {
    setAvailableQuotes([...judgeQuotes]);
    setUsedQuotes([]);
    setIsLoading(true);
    
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * judgeQuotes.length);
      const newQuote = judgeQuotes[randomIndex];
      
      setCurrentQuote(newQuote);
      setUsedQuotes([newQuote]);
      setAvailableQuotes(judgeQuotes.filter((_, index) => index !== randomIndex));
      setIsLoading(false);
    }, 500);
  };


  useEffect(() => {
    if (availableQuotes.length > 0 && !currentQuote) {
      generateRandomQuote();
    }
  }, [availableQuotes, currentQuote]);

  const getProgressInfo = () => {
    const total = judgeQuotes.length;
    const used = usedQuotes.length;
    const remaining = availableQuotes.length;
    
    return {
      total,
      used,
      remaining,
      percentage: Math.round((used / total) * 100)
    };
  };

  const progress = getProgressInfo();

  return (
    <div className="quote-generator">
      <div className="generator-container">
        <h1 className="generator-title">
          Генератор судейских цитат
        </h1>
        
        {/* Прогресс бар */}
        <div className="progress-container">
          <div className="progress-info">
            <span>Использовано: {progress.used}/{progress.total}</span>
            <span>Осталось: {progress.remaining}</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${progress.percentage}%` }}
            ></div>
          </div>
          <div className="progress-percentage">{progress.percentage}%</div>
        </div>

        <div className="quote-display">
          {isLoading ? (
            <div className="loading">Загрузка цитаты...</div>
          ) : (
            <>
              <div className="quote-text">"{currentQuote}"</div>
              {progress.remaining === 0 && (
                <div className="reset-notice">
                  🎉 Все цитаты показаны! Начинаем заново.
                </div>
              )}
            </>
          )}
        </div>

        <div className="buttons-container">
          <button 
            className="generate-button"
            onClick={generateRandomQuote}
            disabled={isLoading}
          >
            {progress.remaining === 0 ? "Начать заново" : "Новая цитата"}
          </button>
          
          {usedQuotes.length > 0 && (
            <button 
              className="reset-button"
              onClick={resetQuotes}
              disabled={isLoading}
            >
              Сбросить прогресс
            </button>
          )}
        </div>

        <div className="instructions">
          {progress.remaining > 0 
            ? `Нажмите кнопку для получения случайной цитаты (без повторов). Всего доступно ${progress.total} уникальных цитат`
            : "Все цитаты показаны! Нажмите кнопку чтобы начать заново"
          }
        </div>

        {/* История использованных цитат */}
        {usedQuotes.length > 0 && (
          <div className="history-section">
            <h3>История цитат ({usedQuotes.length} из {progress.total}):</h3>
            <div className="history-list">
              {usedQuotes.map((quote, index) => (
                <div 
                  key={index} 
                  className={`history-item ${quote === currentQuote ? 'current' : ''}`}
                >
                  {index + 1}. "{quote}"
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuoteGenerator;