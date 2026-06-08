const districtsInfo = {
  royal: {
    title: "1. เขตพิทักษ์และสยามมงกุฎ",
    desc: "ศูนย์กลางแห่งการนำพาความรุ่งโรจน์ของ Leo Metropolis เป็นย่านที่มีสถาปัตยกรรมอันโอ่อ่าและยิ่งใหญ่ที่สุดในเมือง มุ่งเน้นไปที่งานบริหารจัดการความปลอดภัย คอยให้ความช่วยเหลือดูแลปกป้องมิตรประเทศและผู้อาศัย เพื่อแสดงภาวะผู้นำที่แท้จริง",
    mainTask: "นำทางและคุ้มครองรักษาความสงบ",
    targetPeople: "ผู้นำฝ่ายบริหาร, ผู้ปกป้อง"
  },
  theatre: {
    title: "2. ลานดนตรีส่องสปอตไลท์",
    desc: "พื้นที่ความบันเทิงที่ขับเคลื่อนด้วยแสงสีเสียงระดับโลกตลอด 24 ชั่วโมง เพื่อส่งเสริมความคิดสร้างสรรค์อันกระตือรือร้นของชาวสิงโต ย่านนี้เปิดโอกาสให้แสดงออกด้านศิลปะ ดนตรี และการละคร",
    mainTask: "สร้างความสุขและแรงบันดาลใจด้วยเสียงศิลป์",
    targetPeople: "ศิลปิน, นักแสดง, นักคิดสร้างสรรค์"
  },
  meditation: {
    title: "3. สถาบันควบคุมระดับเพลิงอารมณ์",
    desc: "อาศรมฝึกจิตและทัศนคติสำหรับชาวเมืองเพื่อลดจุดอ่อน เช่น ความดื้อดึง การเอาตนเองเป็นศูนย์กลาง ความเจ้าอารมณ์ และความถือตัว ย่านนี้เต็มไปด้วยความเงียบสงบ สวนหินเซน และสระน้ำปรับระดับใจให้มีความประนีประนอมสูง",
    mainTask: "ระบายความมั่นใจส่วนเกิน ขัดเกลาความอ่อนโยน",
    targetPeople: "ที่ปรึกษา, นักผ่อนคลายจิตวิทยา"
  },
  embassy: {
    title: "4. ท่ากัลยาณมิตรสากล",
    desc: "ด่านและท่าเรือเปิดต้อนรับผู้มาเยือนจากมิตรราศีภายนอก เพื่อสะท้อนลักษณะนิสัยรักพวกพ้อง ใจกว้าง และมีความซื่อสัตย์เป็นเลิศของชาวสิงโต มีระบบต้อนรับที่พร้อมเอื้อเฟื้อเผื่อแผ่ทรัพยากร",
    mainTask: "สานสัมพันธ์ เจรจาพานิชย์อย่างเท่าเทียม",
    targetPeople: "ทูตสัมพันธไมตรี, ผู้ประสานงานสากล"
  }
};

const matchData = {
  aries: {
    title: "ราศีเมษ (Aries) & ราศีสิงห์ (Leo)",
    score: "99%",
    desc: "สมาพันธ์ไฟที่ยอดเยี่ยมที่สุด! ทั้งคู่ต่างมีความกระตือรือร้นและมั่นใจอย่างเหลือล้น เมษรักการผจญภัยส่วนสิงห์ชื่นชอบในการนำทาง เป็นคู่คิดและคู่อำนาจที่เข้าใจศักดิ์ศรีของกันและกันแบบไม่มีใครเทียม"
  },
  sagittarius: {
    title: "ราศีธนู (Sagittarius) & ราศีสิงห์ (Leo)",
    score: "96%",
    desc: "สองพลังใจกว้างและรักพวกรักพ้องอย่างเด่นชัด ชาวธนูคอยสร้างความกระตือรือร้นและอารมณ์ขันที่เข้ากับธรรมชาติอบอุ่นของชาวสิงโตได้อย่างสมบูรณ์แบบ ส่งผลให้ความสัมพันธ์มีแต่ความสนุกและความไว้เนื้อเชื่อใจ"
  },
  gemini: {
    title: "ราศีเมถุน (Gemini) & ราศีสิงห์ (Leo)",
    score: "89%",
    desc: "ธาตุลมจากเมถุนคอยโหมกระพือไฟสิงห์ให้ลุกชัชวาลอย่างสร้างสรรค์! เมถุนชอบความหลากหลายและมีความร่าเริงซึ่งช่วยลดแรงกดดันของสิงห์ได้ดี ในขณะที่สิงห์ทำหน้าที่เป็นเสมือนศูนย์กลางการดูแลอย่างมั่นคง"
  },
  virgo: {
    title: "ราศีกันย์ (Virgo) & ราศีสิงห์ (Leo)",
    score: "83%",
    desc: "แม้จะมีวิถีชีวิตต่างกัน แต่ความใส่ใจในรายละเอียดและนิสัยซื่อสัตย์ของชาวกันย์ คือสิ่งที่ทำให้ชาวสิงโตเชื่อถือในใจอย่างหมดเปลือก กันย์สามารถเป็นกุนซือที่ดีที่ช่วยเตือนสิงห์เรื่องความดื้อรั้นได้ดีเยี่ยม"
  }
};

const oracleCards = [
  {
    title: "ไพ่จักรพรรดิแห่งดวงตะวัน",
    summary: "วันนี้ชะตาชีวิตของคุณจะฉายแสงโดดเด่น จงแสดงความมั่นใจและการตัดสินใจอย่างชาญฉลาด",
    work: "โอกาสการนำเสนองานไอเดียหรืองานใหญ่ระดับผู้บริหารสำเร็จดีเยี่ยม มีโอกาสได้คุมโปรเจกต์อิสระ",
    love: "ความสัมพันธ์รุ่งโรจน์หากมอบความจริงใจเต็มร้อย ความกว้างขวางของคุณจะดึงดูดเสน่ห์ชั้นเลิศ"
  },
  {
    title: "ไพ่ดาบสิงโตอารักขา",
    summary: "ความซื่อสัตย์และการปกป้องคนที่คุณรักจะสร้างเกียรติยศและคุณงามความดีให้กับสังคมรอบข้าง",
    work: "เหมาะกับการเข้าช่วยแก้ไขปัญหาให้ทีมงาน เป็นที่ปรึกษาที่พึ่งพาได้ และจะได้รับความเคารพนับถือสูง",
    love: "ความสัมพันธ์แน่นแฟ้นลึกซึ้ง ความซื่อสัตย์และพฤติกรรมดูแลรักษาพวกรักพ้องของคุณทำให้คู่รักรักคุณมากขึ้น"
  },
  {
    title: "ไพ่อารมณ์อันสุขุม",
    summary: "การควบคุมความดื้อรั้นและการลดความทระนงตนลง จะเปลี่ยนความร้อนรุ่มกลายเป็นชัยชนะ",
    work: "ระวังการเผชิญหน้าทางคำพูดกับเพื่อนร่วมงาน ควรรับฟังความคิดเห็นเพื่อป้องกันความขัดแย้งเชิงศักดิ์ศรี",
    love: "อย่าให้ความเย่อหยิ่งเข้าครอบงำความรัก ลดละความดื้อดึงแล้วพูดจาด้วยความอบอุ่นจะเชื่อมโยงกันได้ทันที"
  }
];

const chatResponses = [
  "ฮ่าฮ่า! การเป็นผู้นำที่ดีไม่ได้อยู่แค่การยืนเป็นจุดสนใจ แต่คือการพร้อมดูแลปกป้องเพื่อนฝูงด้วยความจริงใจต่างหากล่ะ!",
  "ด้านการงานงั้นหรือ? มหาอำนาจของสิงโตต้องการพื้นที่อิสระในการสร้างสรรค์ไอเดีย อย่าให้ใครมาตีกรอบศักยภาพของเจ้า!",
  "ความรักของชาวเรานั้นโรแมนติกหนักแน่น แต่จำไว้ด้วยว่าเราต้องลดความดื้อดึงและคอยเอาใจใส่คู่รักของเราสม่ำเสมอด้วยเช่นกัน",
  "บางครั้งการยอมลงให้ผู้อื่นไม่ใช่ความพ่ายแพ้ แต่มันสะท้อนถึง 'ใจกว้างดั่งมหาสมุทร' ของผู้เป็นผู้นำอย่างสิงโตที่แท้จริง!"
];

function changeDistrict(type) {
  document.querySelectorAll('.district-tab').forEach(tab => {
    tab.classList.toggle('active', tab.id === `tab-${type}`);
  });

  const data = districtsInfo[type];
  const screen = document.getElementById('district-screen');
  if (!screen || !data) return;

  screen.innerHTML = `
    <span class="detail-tag">เขตบริการหลัก</span>
    <h3 class="detail-title">${data.title}</h3>
    <p class="detail-copy">${data.desc}</p>
    <div class="detail-grid">
      <div class="detail-card">
        <span class="detail-label">ภารกิจหลักประจำย่าน</span>
        <div class="detail-value">${data.mainTask}</div>
      </div>
      <div class="detail-card">
        <span class="detail-label">ประเภทบุคคลที่รองรับ</span>
        <div class="detail-value">${data.targetPeople}</div>
      </div>
    </div>
  `;
}

function calculateMatch(type) {
  document.querySelectorAll('.alliance-btn').forEach(btn => {
    btn.classList.toggle('active', btn.id === `btn-${type}`);
  });

  const info = matchData[type];
  if (!info) return;

  document.getElementById('score-text').innerText = info.score;
  document.getElementById('partner-title').innerText = info.title;
  document.getElementById('partner-desc').innerText = info.desc;
  document.getElementById('match-screen').classList.add('visible');
}

let flippedState = false;

function flipOracleCard() {
  const inner = document.getElementById('oracle-card-inner');
  if (!inner) return;

  if (!flippedState) {
    const randomCard = oracleCards[Math.floor(Math.random() * oracleCards.length)];
    document.getElementById('card-reveal-title').innerText = randomCard.title;
    document.getElementById('card-reveal-summary').innerText = randomCard.summary;
    document.getElementById('oracle-title-panel').innerText = randomCard.title;
    document.getElementById('oracle-desc-panel').innerText = randomCard.summary;
    document.getElementById('oracle-work-panel').innerText = randomCard.work;
    document.getElementById('oracle-love-panel').innerText = randomCard.love;
    inner.classList.add('card-flipped');
    flippedState = true;
  } else {
    inner.classList.remove('card-flipped');
    document.getElementById('oracle-title-panel').innerText = "รอดึงดูดพลังงานจากดวงดาว...";
    document.getElementById('oracle-desc-panel').innerText = "โปรดคลิกที่การ์ดทางซ้ายเพื่อขอรับคำแนะนำในการงานและคำแนะนำด้านความสัมพันธ์...";
    document.getElementById('oracle-work-panel').innerText = "---";
    document.getElementById('oracle-love-panel').innerText = "---";
    flippedState = false;
  }
}

function toggleMayorChat() {
  const box = document.getElementById('mayor-chat-box');
  if (!box) return;
  box.classList.toggle('visible');
}

function sendChatMessage() {
  const input = document.getElementById('chat-input');
  const value = input.value.trim();
  if (!value) return;

  const scroller = document.getElementById('chat-scroller');
  const userMessage = document.createElement('div');
  userMessage.className = 'chat-message user';
  userMessage.innerHTML = `<div class="bubble">${value}</div>`;
  scroller.appendChild(userMessage);
  scroller.scrollTop = scroller.scrollHeight;
  input.value = '';

  setTimeout(() => {
    const response = chatResponses[Math.floor(Math.random() * chatResponses.length)];
    const mayorMessage = document.createElement('div');
    mayorMessage.className = 'chat-message';
    mayorMessage.innerHTML = `<div class="bubble">${response}</div>`;
    scroller.appendChild(mayorMessage);
    scroller.scrollTop = scroller.scrollHeight;
  }, 850);
}

window.changeDistrict = changeDistrict;
window.calculateMatch = calculateMatch;
window.flipOracleCard = flipOracleCard;
window.toggleMayorChat = toggleMayorChat;
window.sendChatMessage = sendChatMessage;

document.addEventListener('DOMContentLoaded', function () {
  changeDistrict('royal');
});
