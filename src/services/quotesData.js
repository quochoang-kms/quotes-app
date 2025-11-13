export const quotes = [
  {
    id: 1,
    text: "Cuộc sống là 10% những gì xảy ra với bạn và 90% cách bạn phản ứng với nó.",
    author: "Charles R. Swindoll"
  },
  {
    id: 2,
    text: "Cách tốt nhất để dự đoán tương lai là tạo ra nó.",
    author: "Peter Drucker"
  },
  {
    id: 3,
    text: "Thành công không phải là chìa khóa của hạnh phúc. Hạnh phúc là chìa khóa của thành công.",
    author: "Albert Schweitzer"
  },
  {
    id: 4,
    text: "Đừng đếm những ngày, hãy làm cho những ngày đó có ý nghĩa.",
    author: "Muhammad Ali"
  },
  {
    id: 5,
    text: "Hành động là chìa khóa cơ bản để đạt được mọi thành công.",
    author: "Pablo Picasso"
  },
  {
    id: 6,
    text: "Điều duy nhất không thể thay thế được là kinh nghiệm.",
    author: "Oscar Wilde"
  },
  {
    id: 7,
    text: "Tôi chưa bao giờ thất bại. Tôi chỉ tìm ra 10,000 cách không hoạt động.",
    author: "Thomas Edison"
  },
  {
    id: 8,
    text: "Khởi đầu là phần quan trọng nhất của công việc.",
    author: "Plato"
  },
  {
    id: 9,
    text: "Giáo dục là vũ khí mạnh nhất bạn có thể dùng để thay đổi thế giới.",
    author: "Nelson Mandela"
  },
  {
    id: 10,
    text: "Hãy là chính mình, những người khác đã có người làm rồi.",
    author: "Oscar Wilde"
  }
];

export const getRandomQuote = () => {
  return quotes[Math.floor(Math.random() * quotes.length)];
};

export const getQuoteById = (id) => {
  return quotes.find(quote => quote.id === id);
};