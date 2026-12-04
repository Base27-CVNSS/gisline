const events = [
  {id:'JP', country:'Nhật Bản', lon:138, lat:37, time:'00:00', stage:'Danh tính', title:'Tín hiệu vùng khi đăng ký', note:'Hồ sơ mẫu ghi nhận một vùng đăng ký cần đối chiếu với vùng áp dụng ưu đãi.', evidence:'Đối chiếu mã sự kiện đăng ký đã ẩn danh và bản điều kiện ưu đãi có hiệu lực tại thời điểm đó.', related:[]},
  {id:'TR', country:'Thổ Nhĩ Kỳ', lon:35, lat:39, time:'00:15', stage:'Kích hoạt', title:'Liên hệ giữa giao dịch và thuê bao', note:'Giả thuyết đặt ra là nhiều thuê bao có thể xuất hiện dưới cùng một tham chiếu giao dịch.', evidence:'So sánh mã giao dịch đã ẩn danh, lịch sử gia hạn và thay đổi trạng thái thuê bao.', related:['JP']},
  {id:'PH', country:'Philippines', lon:122, lat:12, time:'00:22', stage:'Kích hoạt', title:'So sánh dữ liệu giá vùng', note:'Hồ sơ dùng Philippines làm điểm so sánh cho giả thuyết chênh lệch giá.', evidence:'Đối chiếu bảng giá cùng thời điểm, loại gói, thuế và đơn vị tiền tệ.', related:['TR']},
  {id:'VN', country:'Việt Nam', lon:106, lat:16, time:'01:00', stage:'Phân phối', title:'Ghi nhận tin rao bán lại', note:'Một tin rao giả lập được gắn vào hồ sơ để xem xét mối liên hệ với các sự kiện kích hoạt.', evidence:'Đối chiếu thời điểm đăng tin và chứng từ đã ẩn danh. Giá rao riêng lẻ chưa đủ để xác định nguồn tài khoản.', related:['TR','PH']},
  {id:'US', country:'Hoa Kỳ', lon:-98, lat:38, time:'02:10', stage:'Đối soát', title:'Đối soát thông tin thanh toán', note:'Điểm tham chiếu để xem xét sự khác biệt giữa vùng đăng ký và vùng thanh toán trong hồ sơ mẫu.', evidence:'Kiểm tra lịch sử điều chỉnh giá, hoàn tiền và kết quả đối soát của nhà cung cấp.', related:['VN']}
];
const stages = document.querySelector('#stage');
for (const stage of new Set(events.map(event => event.stage))) stages.add(new Option(stage, stage));
let selected = events[0].id;
function project(event) {
  return [(event.lon + 180) * 3, (85 - event.lat) * 3];
}
function choose(id) {
  selected = id;
  render();
}
function render() {
  const visible = events.filter(event => !stages.value || stages.value === event.stage);
  const active = visible.find(event => event.id === selected) || visible[0];
  selected = active.id;
  const edges = [];
  for (const target of visible) {
    for (const source of visible.filter(event => target.related.includes(event.id))) {
      const [x,y] = project(source);
      const [u,v] = project(target);
      const color = [target.id,source.id].includes(selected) ? '#a95632' : '#638479';
      edges.push(`<path d="M${x} ${y} Q${(x+u)/2} ${Math.min(y,v)-Math.min(95,Math.abs(u-x)*.2)} ${u} ${v}" fill="none" stroke="${color}" stroke-width="2" stroke-dasharray="5 4"/>`);
    }
  }
  document.querySelector('#links').innerHTML = edges.join('');
  document.querySelector('#points').innerHTML = visible.map(event => {
    const [x,y] = project(event);
    return `<g class="point ${event.id===selected?'selected':''}" data-id="${event.id}" role="button" tabindex="0" aria-label="${event.country}" aria-pressed="${event.id===selected}" transform="translate(${x} ${y})"><title>${event.country}</title><rect x="-14" y="-14" width="28" height="28" fill="transparent"/><circle r="7"/><text x="10" y="-8">${event.id}</text></g>`;
  }).join('');
  document.querySelector('#timeline').innerHTML = visible.map(event =>
    `<button class="row" data-id="${event.id}" aria-pressed="${event.id===selected}"><time>+${event.time}</time><span class="code">${event.id}</span><strong>${event.title}</strong><small>${event.stage}</small></button>`
  ).join('');
  const adjacent = events.filter(event => active.related.includes(event.id) || event.related.includes(active.id));
  document.querySelector('#detail').innerHTML = `<h2>${active.country}</h2><div class="code">+${active.time} · ${active.stage}</div><h3>${active.title}</h3><p>${active.note}</p><h3>Chứng cứ cần đối chiếu</h3><p>${active.evidence}</p><h3>Liên hệ trong hồ sơ</h3><p>${adjacent.map(event => event.country).join(' · ')}</p><small>Trạng thái: Giả thuyết chưa xác minh</small>`;
}
function activate(event) {
  const item = event.target.closest('[data-id]');
  if (!item) return;
  const container = item.parentElement;
  choose(item.dataset.id);
  container.querySelector(`[data-id="${selected}"]`).focus({preventScroll:true});
}
document.querySelector('#timeline').addEventListener('click', activate);
document.querySelector('#points').addEventListener('click', activate);
document.querySelector('#points').addEventListener('keydown', event => {
  if (['Enter',' '].includes(event.key)) {
    event.preventDefault();
    activate(event);
  }
});
stages.addEventListener('change', render);
render();
