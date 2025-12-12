// ========================================
// 클릭 로그 기능 (localStorage 저장)
// ========================================

// 날짜/시간 포맷 함수
function getFormattedDateTime() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  return year + '-' + month + '-' + day + ' ' + hours + ':' + minutes;
}

// 로그 저장 함수
function saveClickLog(buttonName) {
  // 기존 로그 가져오기
  var logs = localStorage.getItem('clickLogs');
  if (logs) {
    logs = JSON.parse(logs);
  } else {
    logs = [];
  }
  
  // 새 로그 생성
  var newLog = {
    id: logs.length + 1,
    message: getFormattedDateTime() + ' ' + buttonName,
    button: buttonName,
    time: getFormattedDateTime()
  };
  
  // 로그 추가 및 저장
  logs.push(newLog);
  localStorage.setItem('clickLogs', JSON.stringify(logs));
  
  // 콘솔에 확인 메시지 출력
  console.log('📝 저장됨: ' + newLog.message);
}

// 설문하기 버튼 클릭
function onSurveyClick() {
  saveClickLog('설문하기 클릭');
  console.log('✅ 설문하기 버튼이 클릭되었습니다.');
}

// 보러가기(체험하기) 버튼 클릭
function onDemoClick() {
  saveClickLog('보러가기 클릭');
  console.log('✅ 보러가기 버튼이 클릭되었습니다.');
}

// ========================================
// 저장된 기록 확인 함수들
// ========================================

// 모든 로그 보기
function showAllLogs() {
  var logs = localStorage.getItem('clickLogs');
  if (logs) {
    logs = JSON.parse(logs);
    console.log('📋 === 전체 클릭 기록 ===');
    for (var i = 0; i < logs.length; i++) {
      console.log(logs[i].message);
    }
    console.log('📋 === 총 ' + logs.length + '개 기록 ===');
  } else {
    console.log('📋 저장된 기록이 없습니다.');
  }
  return logs;
}

// 로그 전체 삭제
function clearAllLogs() {
  localStorage.removeItem('clickLogs');
  console.log('🗑️ 모든 기록이 삭제되었습니다.');
}

// ========================================
// 스크롤 애니메이션 (기존 기능 유지)
// ========================================

document.addEventListener('DOMContentLoaded', function() {
  // IntersectionObserver 지원 확인
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });

    // 애니메이션 적용할 요소들
    var cards = document.querySelectorAll('.card');
    var infoCards = document.querySelectorAll('.info-card');
    var serviceCards = document.querySelectorAll('.service-card');
    var ctaSection = document.querySelectorAll('.cta-section');
    
    var allElements = [];
    cards.forEach(function(el) { allElements.push(el); });
    infoCards.forEach(function(el) { allElements.push(el); });
    serviceCards.forEach(function(el) { allElements.push(el); });
    ctaSection.forEach(function(el) { allElements.push(el); });
    
    allElements.forEach(function(el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(el);
    });
  }

  // 동적으로 클릭 이벤트 리스너 추가
  var surveyButton = document.querySelector('.cta-button.survey-btn');
  if (surveyButton) {
    surveyButton.addEventListener('click', onSurveyClick);
  }

  var demoButton = document.querySelector('.cta-button.demo-btn');
  if (demoButton) {
    demoButton.addEventListener('click', onDemoClick);
  }
});

// 페이지 로드 완료 메시지
console.log('✅ app.js 로드 완료');
console.log('💡 showAllLogs() - 저장된 기록 보기');
console.log('💡 clearAllLogs() - 기록 전체 삭제');