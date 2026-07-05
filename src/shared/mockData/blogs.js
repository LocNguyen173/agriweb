const blogCategories = [
  {
    _id: 'farming',
    name: 'Canh tac',
    description: 'Kinh nghiem canh tac va quan ly mua vu.'
  },
  {
    _id: 'plant-care',
    name: 'Cham soc cay trong',
    description: 'Ky thuat dinh duong, tuoi tieu va phong benh.'
  },
  {
    _id: 'technology',
    name: 'Cong nghe nong nghiep',
    description: 'Ung dung cong nghe vao san xuat nong nghiep.'
  },
  {
    _id: 'market',
    name: 'Thi truong',
    description: 'Goc nhin ve dau ra, bao quan va xu huong tieu dung.'
  }
]

const blogs = [
  {
    _id: 'blog-001',
    id: 'blog-001',
    title: '5 buoc chuan bi dat truoc khi xuong giong',
    description: 'Quy trinh lam dat, bo sung huu co va kiem tra pH giup cay con phat trien khoe.',
    content: '<p>Dat tot la nen tang cua mot mua vu on dinh. Truoc khi xuong giong, nguoi trong nen don sach tan du cay benh, xoi dat vua du, bo sung phan huu co hoai muc va kiem tra pH.</p><h2>Cac viec can lam</h2><ul><li>Lam sach co dai va tan du thuc vat.</li><li>Bon lot bang phan huu co hoai muc.</li><li>Dam bao dat thoat nuoc nhung van giu am.</li></ul>',
    image: require('@/assets/images/blog1.jpg'),
    category: blogCategories[0],
    created_at: '2026-06-24T09:00:00.000Z'
  },
  {
    _id: 'blog-002',
    id: 'blog-002',
    title: 'Tuoi nho giot cho vuon rau nho',
    description: 'Cach lap dat he tuoi nho giot don gian de tiet kiem nuoc va giam cong cham soc.',
    content: '<p>Tuoi nho giot dua nuoc den gan vung re, giam that thoat va han che la bi uot qua lau. He thong phu hop cho vuon rau, luong cay gia vi va cay trong chau.</p><h2>Luu y van hanh</h2><p>Loc nuoc dinh ky, kiem tra ap luc va xa duong ong moi tuan de tranh tac bec.</p>',
    image: require('@/assets/images/blog2.jpg'),
    category: blogCategories[1],
    created_at: '2026-06-21T09:00:00.000Z'
  },
  {
    _id: 'blog-003',
    id: 'blog-003',
    title: 'Ung dung drone trong giam sat dong ruong',
    description: 'Drone giup quan sat sinh truong, phat hien vung thieu nuoc va lap ke hoach cham soc som.',
    content: '<p>Drone khong thay the hoan toan kinh nghiem dong ruong, nhung giup nguoi quan ly co cai nhin rong va nhanh hon. Anh chup dinh ky co the phat hien bat thuong ve mau la, do dong deu va tinh trang nuoc.</p>',
    image: require('@/assets/images/blog3.jpg'),
    category: blogCategories[2],
    created_at: '2026-06-18T09:00:00.000Z'
  },
  {
    _id: 'blog-004',
    id: 'blog-004',
    title: 'Bao quan nong san sau thu hoach',
    description: 'Nhung nguyen tac co ban de giam hao hut va giu chat luong nong san khi van chuyen.',
    content: '<p>Sau thu hoach, nong san can duoc lam mat, phan loai va dong goi phu hop. Moi loai cay trai co nguong nhiet do va do am bao quan rieng, vi vay can lap quy trinh theo tung nhom san pham.</p>',
    image: require('@/assets/images/blog4.jpg'),
    category: blogCategories[3],
    created_at: '2026-06-15T09:00:00.000Z'
  },
  {
    _id: 'blog-005',
    id: 'blog-005',
    title: 'Nhan biet som cay thieu dinh duong',
    description: 'Mau la, toc do sinh truong va vung re la cac dau hieu can quan sat thuong xuyen.',
    content: '<p>Cay thieu dam thuong vang la gia, thieu kali co the chay mep la, con thieu lan lam cay cham lon. Can ket hop quan sat voi lich bon phan va dieu kien dat de dieu chinh dung.</p>',
    image: require('@/assets/images/high-tech.jpg'),
    category: blogCategories[1],
    created_at: '2026-06-12T09:00:00.000Z'
  },
  {
    _id: 'blog-006',
    id: 'blog-006',
    title: 'Lap ke hoach mua vu dua tren du bao thoi tiet',
    description: 'Theo doi mua, nhiet do va do am giup giam rui ro trong gieo trong va phong benh.',
    content: '<p>Ke hoach mua vu nen co khoang dem cho cac dot mua lon, nang nong hoac sau benh phat sinh. Nguoi trong nen ghi chep du lieu tai ruong de dieu chinh lich xuong giong cho nhung vu tiep theo.</p>',
    image: require('@/assets/images/feature-img.jpg'),
    category: blogCategories[0],
    created_at: '2026-06-09T09:00:00.000Z'
  }
]

const formatBlogDate = (blog) => ({
  ...blog,
  date: blog.created_at ? new Date(blog.created_at).toLocaleDateString('vi-VN') : ''
})

const getBlogsByDate = (date) => {
  const selectedDate = new Date(date).toLocaleDateString('vi-VN')
  return blogs.filter(blog => (
    new Date(blog.created_at).toLocaleDateString('vi-VN') === selectedDate
  ))
}

export {
  blogCategories,
  blogs,
  formatBlogDate,
  getBlogsByDate
}
