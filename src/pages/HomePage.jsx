import React from "react";
import "../App.css";
import bannerImg from "../Assets/slider_1.jpg";

// Khởi tạo Functional Component HomePage
const HomePage = () => {
  return (
    // Thẻ div bao bọc ngoài cùng (React bắt buộc phải có 1 thẻ cha bọc toàn bộ component)
    <div>
      {/* ẢNH BANNER */}
      {/* 👍 THÍCH: Đã thêm thuộc tính alt="Banner" rất tốt cho SEO và người khiếm thị. */}
      {/* ⚠️ KHÔNG THÍCH: Thư mục `/Assets/` nếu đặt ở thư mục `public` thì chạy được, nhưng nếu đặt trong `src` thì sẽ bị lỗi không hiện ảnh khi build. Nên dùng `import bannerImg from '../../Assets/slider_1.jpg'` */}
      <img
        src={bannerImg}
        alt="Banner"
        style={{ width: "100%", height: "auto" }}
      />

      {/* KHU VỰC 1: CÂU CHUYỆN THƯƠNG HIỆU VÀ VIDEO */}
      <div className="home-infor">
        {/* Khối chữ (Bên trái) */}
        <div className="text-infor">
          <h2>CÂU CHUYỆN THƯƠNG HIỆU</h2>
          <h3>SỨ MỆNH CỦA NHÀ SUITS</h3>
          <p>
            The Suits House đem đến cho khách hàng trải nghiệm may đo suit nhanh
            nhất trong 06 tiếng bằng phương pháp may đo truyền thống kết hợp
            công nghệ và chất lượng dịch vụ tận tâm, chu đáo và chuyên nghiệp.
          </p>

          <h3>NIỀM TỰ HÀO CỦA NHÀ SUITS</h3>
          <p>
            Bằng sự nỗ lực không ngừng nghỉ, The Suits House tự tin sẽ trở thành
            thương hiệu suit may đo nhanh nhất đầu tiên tại Việt Nam đưa may mặc
            Việt "đánh dấu" top 10 bản đồ thế giới trong 05 năm tới.
          </p>
        </div>

        {/* Khối Video Youtube (Bên phải) */}
        <div className="video-infor">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/nUdYZZ1kj0A?si=_S1VGXBgtws4ZwXY"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>
      </div>

      {/* KHU VỰC 2: 4 ĐIỂM NỔI BẬT CỦA DỊCH VỤ */}
      {/* 👍 THÍCH: Code chạy được ngay, dễ nhìn, dễ hiểu. Rất phù hợp khi làm UI thô. */}
      {/* ⚠️ KHÔNG THÍCH: Giao diện bị lặp lại cấu trúc HTML (<div> <h2> <p> </div>) tới 4 lần. */}
      {/* Nếu nội dung dài ra, component này sẽ cực kỳ dài. Cách tối ưu sau này là tạo 1 mảng data chứa 4 mục này và dùng hàm `.map()` để render ra giống như cách làm với `products`. */}
      <div className="infor-suits">
        {[
          {
            title: "01. MAY ĐO BỘ SUIT CHỈ TRONG VÒNG 6 TIẾNG",
            text: "Với công nghệ may đo tiên tiến, The Suits House tự hào là nhãn hàng đầu tiên tại Việt Nam với khả năng may đo 01 bộ suit nhanh nhất chỉ trong 06 tiếng.",
          },
          {
            title: "02. BẢO HÀNH TRỌN ĐỜI - CHỈNH SỬA TUYỆT VỜI",
            text: "Chế độ hậu mãi và khả năng chỉnh sửa trang phục vừa vặn tuyệt đối với khách hàng chính là điều The Suits House tự hào nhất.",
          },
          {
            title: "03. MAY ĐO TRUYỀN THỐNG VÀ CÔNG NGHỆ",
            text: "Khác với những phương thức tư vấn bán hàng cơ bản, The Suits House nay đã kết hợp với công nghệ hiện đại nhằm mang đến cho khách hàng trải nghiệm mua sắm hoàn toàn mới lạ.",
          },
          {
            title: "04. DỊCH VỤ BÁN HÀNG HÀI LÒNG NHẤT",
            text: "The Suits House đã và đang trên đường hoàn thành nhiệm vụ trở thành thương hiệu mang lại trải nghiệm hài lòng nhất đến khách hàng cùng phương châm: Phục vụ khách hàng như Người Nhà!",
          },
        ].map((item, idx) => (
          <div key={idx} className="infor-suit-item">
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Xuất component để App.js có thể import và sử dụng
export default HomePage;
