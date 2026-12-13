// DANH SÁCH VIDEO & BÀI VIẾT CỦA BẠN
// Sau này muốn đăng video mới, bạn chỉ cần copy một khối {...} và thêm vào danh sách bên dưới.

const SITE_CONFIG = {
  siteName: "Kho Video Hay & Kiến Thức",
  siteDesc: "Tổng hợp video chia sẻ kiến thức, hướng dẫn chi tiết và đánh giá chuyên sâu.",
  contactEmail: "emailcuaban@gmail.com"
};

const VIDEOS = [
  {
    // Bạn có thể dán nguyên link YouTube hoặc chỉ dán mã ID (vd: dQw4w9WgXcQ)
    url: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    title: "Big Buck Bunny - Phim hoạt hình 3D mã nguồn mở nổi tiếng",
    category: "Giải trí",
    date: "13/12/2026",
    duration: "10:34",
    // QUAN TRỌNG CHO ADSENSE: Nên viết mô tả / tóm tắt / cảm nhận dài khoảng 200-500 chữ cho mỗi video
    article: `Big Buck Bunny là một trong những bộ phim hoạt hình ngắn 3D nổi tiếng nhất được thực hiện hoàn toàn bằng phần mềm mã nguồn mở Blender. Tác phẩm không chỉ mang tính giải trí nhẹ nhàng mà còn là thước đo chuẩn mực để cộng đồng đồ họa và kỹ sư truyền phát video trên toàn thế giới thử nghiệm độ phân giải 4K và 60fps.

Câu chuyện xoay quanh một chú thỏ to lớn nhưng hiền lành, sống hòa thuận với thiên nhiên cho đến khi bị ba sinh vật gặm nhấm tinh nghịch trêu chọc quá mức. Điểm sáng lớn nhất của video nằm ở cách xử lý ánh sáng tự nhiên, chuyển động lông mượt mà và nhịp điệu hài hước không cần lời thoại.

Qua video này, các bạn yêu thích làm phim hoạt hình hoặc dựng video có thể học hỏi rất nhiều về cách kể chuyện bằng hình ảnh (visual storytelling), bố cục góc máy cũng như cách phối hợp âm thanh hiệu ứng để tạo cảm xúc cho người xem mà không cần sử dụng đến bất kỳ câu thoại nào.`
  },
  {
    url: "https://www.youtube.com/watch?v=LXb3EKWsInQ",
    title: "Khám phá thiên nhiên Costa Rica ở độ phân giải 4K siêu nét",
    category: "Khám phá",
    date: "12/12/2026",
    duration: "05:13",
    article: `Costa Rica được mệnh danh là một trong những quốc gia có hệ sinh thái đa dạng sinh học bậc nhất hành tinh. Chỉ chiếm khoảng 0.03% diện tích bề mặt Trái Đất, nhưng nơi đây lại quy tụ tới gần 5% tổng số loài sinh vật của thế giới.

Trong đoạn video 4K này, người xem sẽ được chiêm ngưỡng cận cảnh những khu rừng mưa nhiệt đới rậm rạp, thác nước hùng vĩ và thế giới động vật hoang dã đầy màu sắc như chim Toucan, vẹt đuôi dài hay những chú lười chậm rãi trên tán cây cao.

Đây cũng là tài liệu tham khảo tuyệt vời cho những ai muốn tìm hiểu về kỹ thuật quay phim thiên nhiên hoang dã, cách lấy nét ở môi trường thiếu sáng dưới tán rừng và cách chỉnh màu giữ trọn vẹn vẻ đẹp nguyên bản của thiên nhiên.`
  },
  {
    url: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    title: "Video đầu tiên trong lịch sử được đăng tải lên YouTube (2005)",
    category: "Kiến thức",
    date: "10/12/2026",
    duration: "00:19",
    article: `Ngày 23 tháng 4 năm 2005, Jawed Karim — một trong ba nhà đồng sáng lập YouTube — đã đăng tải đoạn video dài vỏn vẹn 19 giây mang tên "Me at the zoo" tại sở thú San Diego. Không ai có thể ngờ rằng khoảnh khắc giản dị đó lại mở ra kỷ nguyên video trực tuyến lớn nhất lịch sử nhân loại.

Nhìn lại đoạn video này sau hơn hai thập kỷ, chúng ta thấy sự thay đổi chóng mặt của công nghệ: từ chất lượng hình ảnh 240p mờ nhòe thời kỳ đầu đến chuẩn 4K, 8K ngày nay. Tuy nhiên, giá trị cốt lõi của video vẫn không thay đổi: sự chân thực và câu chuyện đời thường luôn có sức hút bền bỉ nhất.`
  }
];