// ★ 여기에 본인의 Google Apps Script 웹 앱 URL을 붙여넣으세요. (비워두면 테스트 모드로 작동합니다)
const SHEET_API_URL = "https://script.google.com/macros/s/AKfycby8mz6WqJs52HnxSzm-69JevyY5DrIQc4sK-37lmssJ5vR-q5cLLHS7KsHzPqwBqMcsUQ/exec";

const SAMPLE_DATA = [
  { id: "LF-001", type: "습득물", category: "전자기기", item_name: "검은색 에어팟 프로 케이스", location: "본관 2층 2-3반 앞 복도", storage: "2층 교무실 분실물함", status: "보관중", date: "2026-12-01" },
  { id: "LF-002", type: "분실물", category: "학용품", item_name: "파란색 3단 필통 (제트스트림 다수)", location: "급식실 입구", storage: "찾으면 1-4반 김민수에게 연락", status: "보관중", date: "2026-12-01" },
  { id: "LF-003", type: "습득물", category: "의류/가방", item_name: "회색 후드집업 (L사이즈)", location: "운동장 스탠드 벤치", storage: "체육관 행정실", status: "보관중", date: "2026-11-30" },
  { id: "LF-004", type: "습득물", category: "기타", item_name: "학생증 (2학년 이서연)", location: "도서관 1열람실 책상", storage: "도서관 사서 데스크", status: "찾음완료", date: "2026-11-29" }
];

// 시트에서 전체 데이터 불러오기
async function fetchItems() {
  if (SHEET_API_URL) {
    try {
      const res = await fetch(SHEET_API_URL);
      const data = await res.json();
      return Array.isArray(data) ? data : SAMPLE_DATA;
    } catch (err) {
      console.error("시트 불러오기 오류:", err);
      alert("시트 데이터를 불러오지 못해 임시 데이터를 표시합니다.");
    }
  }
  const saved = localStorage.getItem("school_lost_found");
  if (!saved) {
    localStorage.setItem("school_lost_found", JSON.stringify(SAMPLE_DATA));
    return [...SAMPLE_DATA];
  }
  return JSON.parse(saved);
}

// 시트에 새 데이터 저장하기
async function saveItem(newItem) {
  if (SHEET_API_URL) {
    await fetch(SHEET_API_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "add", ...newItem })
    });
    return true;
  }
  const items = await fetchItems();
  items.unshift(newItem);
  localStorage.setItem("school_lost_found", JSON.stringify(items));
  return true;
}

// 상태를 '찾음완료'로 변경하기
async function completeItem(id) {
  if (SHEET_API_URL) {
    await fetch(SHEET_API_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "complete", id })
    });
    return true;
  }
  const items = await fetchItems();
  const updated = items.map(item => item.id === id ? { ...item, status: "찾음완료" } : item);
  localStorage.setItem("school_lost_found", JSON.stringify(updated));
  return true;
}
