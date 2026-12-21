/* ==========================================================================
   ĐƯỜNG LÂM AFTER 4PM - INTERACTIVE TRAVEL HANDBOOK & EXPERIENCE ENGINE
   ========================================================================== */

const ITINERARY_DATA = [
  {
    id: "stop-01",
    num: "01",
    day: "day1",
    time: "13:00",
    stamp: null,
    titleVi: "Khởi hành từ Phố cổ Hà Nội",
    titleEn: "Arrival · Pick-up in Hanoi’s Old Quarter",
    descVi: "Xe 16 chỗ đón đoàn tại Phố cổ Hà Nội, rời nhịp phố đông đúc hướng về Sơn Tây. Trên xe, bạn nhận cuốn Sổ tay Đường Lâm và sáu tấm bưu thiếp A6 cho hành trình.",
    descEn: "Pick-up in Hanoi’s Old Quarter. On the bus you receive a handbook and six A6 postcards as the city gives way to the rice fields of Sơn Tây.",
    photos: [
      {
        src: "./assets/images/pho-co-ha-noi-khoi-hanh.jpg",
        capVi: "Điểm đón khách tại Phố cổ Hà Nội lúc 13:00 chiều",
        capEn: "Departure point in Hanoi’s Old Quarter at 13:00"
      },
      {
        src: "./assets/images/dong-lua-duong-lam.jpg",
        capVi: "Cánh đồng lúa bao quanh làng cổ Đường Lâm vào mùa gặt",
        capEn: "Rice fields surrounding Đường Lâm ancient village"
      }
    ]
  },
  {
    id: "stop-02",
    num: "02",
    day: "day1",
    time: "14:30",
    stamp: null,
    titleVi: "Đón khách tại nhà cổ - Nước vối & Chè lam",
    titleEn: "Welcome Home · Nước vối & Chè lam",
    descVi: "Nhận phòng tại ngôi nhà cổ đá ong, cởi giày ngoài hiên và thưởng thức bát nước vối xanh cùng miếng chè lam dẻo thơm vị gừng, lạc rang.",
    descEn: "Check-in at an ancient laterite house; warm nước vối herbal tea and sticky ginger-peanut chè lam. Shoes at the door, please.",
    photos: [
      {
        src: "./assets/images/nuoc-voi.jpg",
        capVi: "Nước vối tươi thanh mát đón khách đường xa",
        capEn: "Freshly brewed herbal vối tea welcoming guests"
      },
      {
        src: "./assets/images/nha-co-kieu-san-gach.jpg",
        capVi: "Hiên nhà cổ lát gạch Bát Tràng và khung cửa gỗ lim trăm tuổi",
        capEn: "Terracotta-tiled veranda and centuries-old wooden doors"
      }
    ]
  },
  {
    id: "stop-03",
    num: "03",
    day: "day1",
    time: "15:00",
    stamp: "①",
    titleVi: "Dạo ngõ đá ong & Nhà thờ Thám hoa Giang Văn Minh",
    titleEn: "Laterite Lanes ① · Mông Phụ Gate & Giang Văn Minh Memorial",
    descVi: "Trong ánh chiều dịu nhẹ, đi qua cổng làng Mông Phụ, men theo những bức tường đá ong đến nhà thờ Thám hoa Giang Văn Minh. Trên đường, hãy chào người dân bằng câu “Chào bác!” để nhận chữ ký bưu thiếp đầu tiên.",
    descEn: "In the soft afternoon light, pass through the old Mông Phụ gate and follow laterite walls to the memorial house of Giang Văn Minh. Along the way, say “Chào bác!” to a villager, and your first postcard is signed.",
    phrase: "“Chào bác!” (Hello, elder!)",
    photos: [
      {
        src: "./assets/images/ngo-da-ong-nang-chieu.jpg",
        capVi: "Người dân gánh hàng trong ngõ đá ong nắng chiều Đường Lâm",
        capEn: "A villager walking with shoulder baskets along a sunlit laterite lane"
      },
      {
        src: "./assets/images/nha-tho-giang-van-minh.jpg",
        capVi: "Cổng tam quan Nhà thờ Thám hoa Giang Văn Minh tại thôn Mông Phụ",
        capEn: "Entrance gate of Giang Văn Minh Memorial House in Mông Phụ"
      },
      {
        src: "./assets/images/cong-lang-mong-phu-ngang.jpg",
        capVi: "Cổng làng Mông Phụ cổ kính dưới tán đa trăm tuổi",
        capEn: "The historic Mông Phụ village gate beneath the ancient banyan"
      }
    ]
  },
  {
    id: "stop-04",
    num: "04",
    day: "day1",
    time: "16:30",
    stamp: "②",
    titleVi: "Gian bếp nhà chủ - Ướp thịt quay đòn lá ổi non",
    titleEn: "Thịt Quay Đòn ② · Marinating with Young Guava Leaves",
    descVi: "Khi khách tham quan trong ngày bắt đầu ra về, nhịp làng chậm lại. Bạn cùng gia chủ băm nhỏ lá ổi non, ướp thịt ba chỉ cuộn quanh đòn tre và nhóm bếp than hồng - hoàn thành bưu thiếp số 2.",
    descEn: "As the day-trippers head home, the village slows down. Help your hosts marinate thịt quay đòn with young guava leaves: that’s postcard two.",
    phrase: "“Ngon quá!” (It’s delicious!)",
    photos: [
      {
        src: "./assets/images/quay-thit-quay-don.jpg",
        capVi: "Thịt quay đòn cuộn đòn tre nướng trên than hồng dậy mùi lá ổi non",
        capEn: "Thịt quay đòn slowly roasted over charcoal with young guava leaves"
      }
    ]
  },
  {
    id: "stop-05",
    num: "05",
    day: "day1",
    time: "18:00",
    stamp: null,
    titleVi: "Mâm cơm gia đình - Mời người lớn tuổi dùng trước",
    titleEn: "Family Dinner · One Tray Around the Elders",
    descVi: "Quây quần quanh một mâm cơm quê với thịt quay đòn bì giòn, cá kho tộ, đậu rán, rau luộc và cà muối; giữ nếp truyền thống mời người lớn tuổi dùng bữa trước.",
    descEn: "One tray of roast pork, braised fish, tofu and greens; we gather together and invite the elders to eat first.",
    phrase: "“Con mời ông bà, cô bác ăn cơm ạ!”",
    photos: [
      {
        src: "./assets/images/mam-com-gia-dinh.jpg",
        capVi: "Mâm cơm truyền thống Đường Lâm với thịt quay, cá kho, đậu rán và canh rau",
        capEn: "Traditional family dinner tray with roast pork, braised fish, tofu and greens"
      }
    ]
  },
  {
    id: "stop-06",
    num: "06",
    day: "day1",
    time: "19:30",
    stamp: "③",
    titleVi: "Đêm đèn lồng & Chuyện Hai Vua dưới gốc đa cổng làng",
    titleEn: "Lantern Night ③ · Story of Two Kings Under the Banyan",
    descVi: "Tay cầm đèn lồng, dạo bước trong những ngõ vắng và lắng nghe câu chuyện hai vị vua sinh ra ở làng: Phùng Hưng và Ngô Quyền. Cuối buổi, người kể chuyện ký bưu thiếp số 3. Tối thứ Bảy có thể hòa nhịp cùng chương trình “Đêm làng cổ”.",
    descEn: "With lanterns in hand, walk the quiet lanes and listen to the story of two kings born here: Phùng Hưng, and Ngô Quyền, hero of Bạch Đằng. At the end, the storyteller signs postcard three.",
    phrase: "“Hay quá!” (How interesting!)",
    photos: [
      {
        src: "./assets/images/ruoc-den-muc-dong.jpg",
        capVi: "Đèn lồng mục đồng thổi sáo cưỡi trâu trong lễ hội đêm Đường Lâm",
        capEn: "Illuminated buffalo-herder lantern float at the Đường Lâm evening festival"
      },
      {
        src: "./assets/images/dem-lang-co-mua-rong.jpg",
        capVi: "Múa rồng rực rỡ tại chương trình “Đêm làng cổ” tối thứ Bảy",
        capEn: "Dragon dance performance during the Saturday “Đêm làng cổ” evening"
      }
    ]
  },
  {
    id: "stop-07",
    num: "07",
    day: "day1",
    time: "21:00",
    stamp: null,
    titleVi: "Làng vào giấc ngủ - Giữ yên tĩnh sau 21:00",
    titleEn: "Good Night · The Village Falls Asleep",
    descVi: "Sau 21:00, những ngõ đá ong chìm vào tĩnh lặng. Tôn trọng giấc ngủ của xóm làng và nghỉ ngơi chuẩn bị cho buổi đạp xe đón bình minh.",
    descEn: "The village falls asleep. Keep quiet after 21:00 as the laterite lanes rest beneath the night sky.",
    photos: [
      {
        src: "./assets/images/loi-di-da-ong-mong-phu.jpg",
        capVi: "Ngõ gạch nghiêng và tường đá ong trầm mặc khi chiều buông",
        capEn: "Herringbone brick lane and weathered laterite walls at dusk"
      },
      {
        src: "./assets/images/cong-lang-da-ong-doc.jpg",
        capVi: "Lối cổng đá ong tĩnh lặng dẫn vào xóm cổ",
        capEn: "Quiet laterite archway leading into the old hamlet"
      }
    ]
  },
  {
    id: "stop-08",
    num: "08",
    day: "day2",
    time: "05:45",
    stamp: "④",
    titleVi: "Đạp xe đón bình minh 4,4 km qua Cầu Cam Lâm & Rặng duối cổ",
    titleEn: "Sunrise Cycling ④ · Cam Lâm Bridge, Two Kings & Ancient Duối Trees",
    descVi: "Khi sương còn phủ trên đồng, đạp xe khoảng 4,4 km (cả đi lẫn về) qua cầu Cam Lâm, đền Phùng Hưng, lăng vua Ngô Quyền trên đồi Hổ Gầm rồi nghỉ chân dưới rặng 18 cây duối cổ nghìn năm tuổi - nhận bưu thiếp số 4.",
    descEn: "While mist still lies on the fields, cycle about 4.4 km (return) across Cam Lâm bridge to Phùng Hưng’s temple and King Ngô Quyền’s tomb on Hổ Gầm Hill, resting beneath ancient duối trees. That’s postcard four.",
    phrase: "“Đẹp quá!” (So beautiful!)",
    photos: [
      {
        src: "./assets/images/dap-xe-cong-lang.jpg",
        capVi: "Đạp xe buổi sớm qua cổng làng cổ bên ao làng tĩnh lặng",
        capEn: "Early-morning cycling through the ancient village gate by the pond"
      },
      {
        src: "./assets/images/cau-cam-lam.jpg",
        capVi: "Góc nhìn từ cầu Cam Lâm nối sang thôn Cam Lâm",
        capEn: "Morning view from Cam Lâm Bridge toward Cam Lâm hamlet"
      },
      {
        src: "./assets/images/lang-ngo-quyen.jpg",
        capVi: "Lăng vua Ngô Quyền uy nghiêm trên đồi Hổ Gầm",
        capEn: "Mausoleum of King Ngô Quyền on Hổ Gầm Hill"
      },
      {
        src: "./assets/images/rang-duoi-co.jpg",
        capVi: "Rặng 18 cây duối cổ thụ hơn 1.000 năm tuổi bên đường làng",
        capEn: "Row of 18 ancient duối trees over a thousand years old"
      }
    ]
  },
  {
    id: "stop-09",
    num: "09",
    day: "day2",
    time: "07:00",
    stamp: null,
    titleVi: "Trà sáng tĩnh lặng - Cất điện thoại, viết điều muốn giữ lại",
    titleEn: "Morning Tea · Phones Away, Slow Sipping",
    descVi: "Trở về hiên nhà cổ, cất điện thoại sang một bên, nhấp ngụm trà sáng ấm nóng và ghi lại vài dòng cảm xúc vào sổ tay.",
    descEn: "Phones away; sip slowly on the veranda and write down moments to keep before breakfast.",
    photos: [
      {
        src: "./assets/images/che-lam-nuoc-voi.jpg",
        capVi: "Ấm trà gốm vẽ chuồn chuồn cùng chè lam phủ bột nếp rang",
        capEn: "Dragonfly ceramic teapot paired with flour-dusted chè lam"
      }
    ]
  },
  {
    id: "stop-10",
    num: "10",
    day: "day2",
    time: "07:30",
    stamp: null,
    titleVi: "Bữa sáng đồng quê - Bánh tẻ nóng & nước vối",
    titleEn: "Country Breakfast · Warm Bánh Tẻ & Nước Vối",
    descVi: "Thưởng thức những chiếc bánh tẻ nóng hổi vừa bóc lá dong, nhân thịt băm mộc nhĩ đậm đà cùng bát nước vối ấm.",
    descEn: "Warm leaf-wrapped bánh tẻ rice cakes with minced pork and wood-ear mushroom, served with nước vối.",
    photos: [
      {
        src: "./assets/images/banh-te.jpg",
        capVi: "Bánh tẻ Đường Lâm gói lá dong xanh buộc lạt trắng",
        capEn: "Steamed Đường Lâm bánh tẻ wrapped in green dong leaves"
      }
    ]
  },
  {
    id: "stop-11",
    num: "11",
    day: "day2",
    time: "08:15",
    stamp: "⑤",
    titleVi: "Thôn Đông Sàng - Chùa Mía 287 pho tượng & Nhà cổ họ Kiều",
    titleEn: "Đông Sàng Hamlet ⑤ · Mía Pagoda (287 Statues) & Kiều Family House",
    descVi: "Thăm Chùa Mía với 287 pho tượng cổ, đền thờ Bà Chúa Mía và ngôi nhà cổ của gia đình họ Kiều; nhớ thưa “Xin phép ạ” trước khi bước vào - nhận chữ ký bưu thiếp số 5.",
    descEn: "In Đông Sàng hamlet: Mía Pagoda with 287 statues, the shrine of Bà Chúa Mía, and the Kiều family’s ancient house. Ask “Xin phép ạ” before stepping in.",
    phrase: "“Xin phép ạ.” (Excuse me, may I?)",
    photos: [
      {
        src: "./assets/images/cong-chua-mia.jpg",
        capVi: "Tam quan Chùa Mía cổ kính dưới bóng đa thôn Đông Sàng",
        capEn: "Historic entrance gate of Mía Pagoda in Đông Sàng hamlet"
      },
      {
        src: "./assets/images/tuong-chua-mia.jpg",
        capVi: "Hệ thống tượng cổ tinh xảo trong điện thờ Chùa Mía",
        capEn: "Intricate ancient wooden and clay statues inside Mía Pagoda"
      },
      {
        src: "./assets/images/bao-thap-chua-mia.jpg",
        capVi: "Bảo tháp Cửu Phẩm Liên Hoa rêu phong trong khuôn viên Chùa Mía",
        capEn: "Moss-draped Nine-Tiered Lotus Stupa in Mía Pagoda grounds"
      },
      {
        src: "./assets/images/nha-co-kieu-anh-ban.jpg",
        capVi: "Nhà cổ ông Kiều Anh Ban với mành tre, hàng cột gỗ xoan và sân gạch",
        capEn: "Kiều Anh Ban’s ancient house with bamboo blinds and brick courtyard"
      }
    ]
  },
  {
    id: "stop-12",
    num: "12",
    day: "day2",
    time: "09:30 – 10:15",
    stamp: "⑥",
    titleVi: "Làng nghề & Thử thách - Gói bánh tẻ, làm chè lam & thăm nhà làm tương",
    titleEn: "Craft, Flavour & The Challenge ⑥ · Bánh Tẻ, Chè Lam & Tương Jars",
    descVi: "Một nhóm gói bánh tẻ và sên chè lam; nhóm còn lại thăm gia đình họ Hà học cách ủ tương nếp. Sau 45 phút hai nhóm đổi lượt và thi vui gói bánh tẻ, cắt chè lam - nhận chữ ký bưu thiếp số 6. Thành phẩm bạn làm được mang về làm quà.",
    descEn: "One group wraps bánh tẻ and makes chè lam; the other learns how the Hà family makes tương. After 45 minutes the groups swap for a friendly contest. Everything you make goes home with you.",
    phrase: "“Cảm ơn bác!” (Thank you!)",
    photos: [
      {
        src: "./assets/images/goi-banh-te.jpg",
        capVi: "Trải nghiệm dàn bột gạo tẻ và xúc nhân thịt mộc nhĩ gói bánh tẻ",
        capEn: "Spreading rice dough and spooning pork-mushroom filling for bánh tẻ"
      },
      {
        src: "./assets/images/cat-che-lam.jpg",
        capVi: "Cắt từng thanh chè lam dẻo thơm gừng lạc phủ bột nếp",
        capEn: "Hand-cutting sticky ginger-peanut chè lam coated in glutinous rice flour"
      },
      {
        src: "./assets/images/chum-tuong-nha-ha.jpg",
        capVi: "Những dãy chum sành ủ tương nếp truyền thống trên sân gạch nhà họ Hà",
        capEn: "Rows of clay jars fermenting soybean tương in the Hà family courtyard"
      }
    ]
  },
  {
    id: "stop-13",
    num: "13",
    day: "day2",
    time: "11:00",
    stamp: null,
    titleVi: "Bữa trưa quê với đặc sản Gà Mía tiến vua",
    titleEn: "Country Lunch · Famous Mía Chicken in Another Ancient House",
    descVi: "Dùng bữa trưa tại một ngôi nhà cổ khác trong làng, thưởng thức đặc sản Gà Mía luộc da vàng giòn thơm lá chanh thái chỉ.",
    descEn: "In another ancient house, enjoy a country lunch featuring the famous boiled Mía chicken with fragrant lime leaves.",
    photos: [
      {
        src: "./assets/images/ga-mia-duong-lam.png",
        capVi: "Gà Mía Đường Lâm luộc chín tới da vàng giòn rắc lá chanh thái chỉ",
        capEn: "Boiled Đường Lâm Mía chicken topped with thinly sliced kaffir lime leaves"
      }
    ]
  },
  {
    id: "stop-14",
    num: "14",
    day: "day2",
    time: "12:15",
    stamp: null,
    titleVi: "Chia tay - Chứng nhận Dân làng Danh dự & Bưu thiếp thứ 7",
    titleEn: "Farewell · Honorary Villager Certificate & Seventh Card",
    descVi: "Đủ sáu chữ ký, bạn nhận Chứng nhận “Dân làng Danh dự”, viết tấm bưu thiếp thứ bảy gửi bạn bè hoặc chính mình một năm sau; 7% chi phí chuyến đi ở lại với quỹ tu bổ nhà cổ.",
    descEn: "Six signatures make you an Honorary Villager. Write a seventh card; 7% of your trip stays here in the house-restoration fund.",
    photos: [
      {
        src: "./assets/images/bo-buu-thiep-chung-nhan.jpg",
        capVi: "Sáu bưu thiếp có chữ ký, phong bì và Chứng nhận Dân làng Danh dự",
        capEn: "Six signed postcards, craft envelope, and Honorary Villager Certificate"
      }
    ]
  },
  {
    id: "stop-15",
    num: "15",
    day: "day2",
    time: "13:00 – 15:00",
    stamp: null,
    titleVi: "Viếng Văn Miếu Sơn Tây & Trở về Hà Nội",
    titleEn: "Homeward · Last Stop at Sơn Tây Temple of Literature",
    descVi: "Trên đường về, đoàn dừng chân tham quan Văn Miếu Sơn Tây cổ kính lúc 13:00 và về tới Phố cổ Hà Nội khoảng 15:00 chiều.",
    descEn: "A last stop at the Sơn Tây Temple of Literature at 13:00; back in Hanoi’s Old Quarter about 15:00.",
    photos: [
      {
        src: "./assets/images/van-mieu-sontay.jpg",
        capVi: "Tứ trụ và cổng nghi môn Văn Miếu Sơn Tây trong nắng chiều",
        capEn: "Four ceremonial pillars and main gate of Sơn Tây Temple of Literature"
      }
    ]
  }
];

const STORIES_DATA = [
  {
    num: "01",
    titleVi: "Phùng Hưng - Bố Cái Đại Vương",
    titleEn: "Phùng Hưng · Bố Cái Đại Vương",
    bodyVi: "Sinh ra ở Đường Lâm, Phùng Hưng lãnh đạo khởi nghĩa chống ách đô hộ nhà Đường vào cuối thế kỷ 8. Sau khi viên quan đô hộ qua đời, nghĩa quân làm chủ thành Tống Bình và ông nắm quyền khoảng bảy năm. Con trai tôn ông là Bố Cái Đại Vương. Đền thờ ông ở thôn Cam Lâm; theo tục xưa, người làng kiêng gọi cha là “bố” để tỏ lòng kính trọng.",
    bodyEn: "Born in Đường Lâm, Phùng Hưng led a revolt against Tang rule in the late 8th century. After the Tang governor died, his forces took the Tống Bình citadel, near today’s Hanoi, and he governed for about seven years. His son honoured him as Bố Cái Đại Vương, “Father-Mother King”. His temple stands in Cam Lâm hamlet, and tradition says villagers avoid calling their fathers “bố” out of respect for him.",
    askVi: "Vì sao người làng xưa kiêng gọi cha là “bố”?",
    askEn: "Why do older villagers avoid one word for “father”?",
    img: "./assets/images/den-phung-hung.jpg",
    capVi: "Đền thờ Bố Cái Đại Vương Phùng Hưng tại thôn Cam Lâm, Đường Lâm",
    capEn: "Temple of Bố Cái Đại Vương Phùng Hưng in Cam Lâm hamlet"
  },
  {
    num: "02",
    titleVi: "Ngô Quyền - Chiến thắng Bạch Đằng, 938",
    titleEn: "Ngô Quyền · Bạch Đằng Victory, 938",
    bodyVi: "Ngô Quyền cũng sinh ra ở Đường Lâm. Năm 938, ông đánh tan quân Nam Hán trên sông Bạch Đằng, chấm dứt thời kỳ dài bị phương Bắc đô hộ, rồi xưng vương và định đô ở Cổ Loa. Đền và lăng của ông ở thôn Cam Lâm, gần đền thờ Phùng Hưng. Hai vị vua làm nên danh xưng “Đất hai vua”.",
    bodyEn: "Ngô Quyền, also from Đường Lâm, is remembered for the Bạch Đằng River victory of 938, when he defeated the Southern Han fleet and ended a long period of northern rule. He then proclaimed himself king and set his capital at Cổ Loa. His temple and mausoleum stand in Cam Lâm hamlet, close to the temple of Phùng Hưng. Together, the two kings give the village its name: the “land of two kings”.",
    askVi: "Gia đình ở đây giữ gìn ký ức về hai vị vua như thế nào?",
    askEn: "How do families here keep the two kings’ memory alive?",
    img: "./assets/images/lang-ngo-quyen.jpg",
    capVi: "Lăng vua Ngô Quyền trên đồi Hổ Gầm nhìn ra đồng bãi sông Tích",
    capEn: "Mausoleum of King Ngô Quyền on Hổ Gầm Hill"
  },
  {
    num: "03",
    titleVi: "Giang Văn Minh - Thám hoa và sứ thần",
    titleEn: "Giang Văn Minh · Scholar & Envoy",
    bodyVi: "Giang Văn Minh sinh năm 1573 ở Mông Phụ, đỗ Thám hoa năm 1628. Năm 1637, ông đi sứ nhà Minh, đối đáp cứng cỏi để giữ thể diện nước Đại Việt và mất ở đó năm 1638. Vua Lê ban câu đối: “Sứ bất nhục quân mệnh, khả vị thiên cổ anh hùng.” Nhà thờ ông ở Mông Phụ, cách đình không xa; đây là điểm kết thúc buổi dạo làng ngày 1.",
    bodyEn: "Giang Văn Minh was born in Mông Phụ in 1573 and won the rank of Thám hoa, third place in the court examination, in 1628. In 1637 he was sent as envoy to the Ming court, where his firm replies defended the dignity of Đại Việt; he died there in 1638. His memorial house stands in Mông Phụ, a short walk from the communal house, and it is where our Day 1 walk ends.",
    askVi: "Gia đình bác đã nghe kể những câu chuyện nào về ông?",
    askEn: "Which stories about him did your family hear growing up?",
    img: "./assets/images/nha-tho-giang-van-minh.jpg",
    capVi: "Nhà thờ Thám hoa Giang Văn Minh tại làng Mông Phụ",
    capEn: "Memorial house of Giang Văn Minh in Mông Phụ"
  },
  {
    num: "04",
    titleVi: "Đình, chùa và tín ngưỡng làng",
    titleEn: "Communal House & Pagoda",
    bodyVi: "Đình Mông Phụ, dựng năm 1684, là nơi dân làng quây quần mỗi dịp lễ hội. Ở thôn Đông Sàng, chùa Mía có 287 pho tượng; gần đó là đền thờ Bà Chúa Mía, vương phi chúa Trịnh Tráng, người con của làng. Đây là nơi thờ tự đang hoạt động: hãy ăn mặc kín đáo, nói khẽ và hỏi trước khi chụp ảnh.",
    bodyEn: "At the heart of Mông Phụ stands the communal house (đình), built in 1684, where villagers have long gathered for festivals and shared decisions. In Đông Sàng hamlet, Mía Pagoda holds 287 statues, and a nearby shrine honours Bà Chúa Mía, a consort of Lord Trịnh Tráng born in the village. These are active places of worship, so dress modestly, speak softly and ask before taking photographs.",
    askVi: "Làng còn tổ chức những lễ hội nào tại đình?",
    askEn: "Which festivals does the village still hold at the communal house?",
    img: "./assets/images/chua-mia-chiem-bai.jpg",
    capVi: "Người dân và du khách thành kính dâng hương tại điện thờ Chùa Mía",
    capEn: "Visitors paying respects at the altar inside Mía Pagoda"
  },
  {
    num: "05",
    titleVi: "Nghề và món của từng nhà",
    titleEn: "Family Crafts & Recipes",
    bodyVi: "Nhiều món ăn ở đây là nghề của từng gia đình. Sáng ngày 2, bạn sẽ gói bánh tẻ, làm chè lam (gừng, lạc, bột nếp) và đến thăm một gia đình làm tương. Mỗi nhà giữ bí quyết riêng, vì thế hãy quan sát, nếm thử và hỏi chuyện.",
    bodyEn: "Many local foods are family crafts. On Day 2 you will wrap bánh tẻ, a slim leaf-wrapped rice cake, and make chè lam, a sticky sweet of ginger, peanuts and glutinous rice flour. You will also visit a family that makes tương, a fermented soybean sauce. Each family guards its own method, so watch closely, taste, and ask questions.",
    askVi: "Cách nhà bác làm tương đã thay đổi thế nào qua các năm?",
    askEn: "What has changed in the way your family makes tương?",
    img: "./assets/images/chum-tuong-nha-ha.jpg",
    capVi: "Sân chum sành ủ tương nếp của gia đình họ Hà dưới nắng Đường Lâm",
    capEn: "Clay jars of fermented soybean tương ripening in the Hà family courtyard"
  },
  {
    num: "06",
    titleVi: "Di sản đang sống",
    titleEn: "Living Heritage",
    bodyVi: "Đường Lâm không phải bảo tàng: nhiều gia đình vẫn sống trong những ngôi nhà đá ong đã tồn tại hàng thế kỷ, và có ngôi nhà từ năm 1649 đã đón khách quốc tế cùng khuấy chè lam, dùng bữa cơm gia đình. Ở lại qua đêm, bạn bước vào nhịp sống thường ngày, và 7% giá tour được trích vào quỹ tu bổ nhà cổ. Hãy đối xử với mỗi ngôi nhà như nhà của chính mình.",
    bodyEn: "Đường Lâm is not a museum. Families still live in their laterite houses, some built centuries ago, and one house from 1649 already welcomes foreign guests to stir chè lam and share meals. Staying overnight, you step into everyday life; 7% of the tour price goes into a fund that helps repair these homes. Please treat every house as someone’s home.",
    askVi: "Sống trong ngôi nhà cổ vất vả nhất ở điểm nào?",
    askEn: "What is hardest about living in an ancient house?",
    img: "./assets/images/nha-co-kieu-san-gach.jpg",
    capVi: "Không gian sinh hoạt ấm cúng trong nếp nhà cổ của người dân Đường Lâm",
    capEn: "Lived-in courtyard and wooden veranda of an ancient Đường Lâm home"
  }
];

const CULINARY_DATA = [
  {
    nameVi: "Thịt quay đòn",
    nameEn: "Thịt quay đòn (Guava-Leaf Roast Pork)",
    descVi: "Thịt ba chỉ cuộn quanh đòn tre, nhồi lá ổi non băm nhuyễn và quay chậm trên than hồng; bạn trực tiếp cùng gia chủ ướp thịt chiều Ngày 1.",
    descEn: "Roast pork marinated with young guava leaves; you help marinate it on Day 1.",
    ingVi: "Nguyên liệu: Thịt ba chỉ lợn, lá ổi non, gia vị truyền thống",
    ingEn: "Ingredients: Pork, young guava leaves",
    img: "./assets/images/thit-quay-don.jpg",
    hasPeanut: false,
    hasSoy: false,
    hasPork: true
  },
  {
    nameVi: "Bánh tẻ",
    nameEn: "Bánh tẻ (Leaf-Wrapped Rice Cake)",
    descVi: "Bánh gạo tẻ thon dài gói lá dong, nhân thịt băm mộc nhĩ; dùng nóng bữa sáng và tự tay gói trong xưởng nghề sáng Ngày 2.",
    descEn: "A slim leaf-wrapped rice cake; warm for breakfast, and you wrap your own in the workshop.",
    ingVi: "Nguyên liệu: Bột gạo tẻ, thịt lợn, mộc nhĩ, lá dong",
    ingEn: "Ingredients: Rice flour, pork, wood-ear mushroom, leaf wrap",
    img: "./assets/images/banh-te.jpg",
    hasPeanut: false,
    hasSoy: false,
    hasPork: true
  },
  {
    nameVi: "Chè lam & nước vối",
    nameEn: "Chè lam & nước vối",
    descVi: "Kẹo dẻo bột nếp rang quyện mật mía, gừng tươi và lạc rang, dùng kèm bát nước vối thanh mát ngay khi đặt chân tới nhà cổ.",
    descEn: "Sticky ginger-and-peanut sweet with herbal vối tea, served on arrival.",
    ingVi: "Nguyên liệu: Bột nếp, lạc rang, gừng, mật mía; lá vối",
    ingEn: "Ingredients: Glutinous rice flour, peanuts, ginger; vối leaves",
    img: "./assets/images/che-lam-nuoc-voi.jpg",
    hasPeanut: true,
    hasSoy: false,
    hasPork: false
  },
  {
    nameVi: "Tương nếp Đường Lâm",
    nameEn: "Tương (Fermented Soybean Sauce)",
    descVi: "Nước chấm truyền thống lên men tự nhiên từ đậu tương, gạo nếp cái hoa vàng và muối trong chum sành phơi nắng tại nhà họ Hà.",
    descEn: "Fermented soybean sauce, ripening slowly in clay jars at the Hà family’s home.",
    ingVi: "Nguyên liệu: Đậu tương, gạo nếp, muối",
    ingEn: "Ingredients: Soybeans, glutinous rice, salt",
    img: "./assets/images/chum-tuong-nha-ha.jpg",
    hasPeanut: false,
    hasSoy: true,
    hasPork: false
  },
  {
    nameVi: "Gà Mía",
    nameEn: "Gà Mía (Boiled Mía Chicken)",
    descVi: "Giống gà bản địa trứ danh vùng Đường Lâm - Sơn Tây, luộc chín tới da vàng giòn tự nhiên, phục vụ trong bữa trưa quê Ngày 2.",
    descEn: "Boiled Mía chicken, served at the Day 2 country lunch.",
    ingVi: "Nguyên liệu: Gà Mía bản địa, lá chanh, rau thơm",
    ingEn: "Ingredients: Chicken, fresh herbs",
    img: "./assets/images/ga-mia-duong-lam.png",
    hasPeanut: false,
    hasSoy: false,
    hasPork: false
  },
  {
    nameVi: "Mâm cơm gia đình",
    nameEn: "Mâm cơm · Family Tray",
    descVi: "Bữa tối quây quần quanh một mâm tròn gồm thịt quay đòn, cá kho tộ, đậu phụ rán, rau luộc và cà muối; giữ nếp mời người lớn tuổi dùng trước.",
    descEn: "Dinner on one tray: roast pork, braised fish, tofu and greens; the elders eat first.",
    ingVi: "Nguyên liệu: Thịt lợn, cá kho, đậu phụ, rau xanh",
    ingEn: "Ingredients: Pork, fish, tofu, greens",
    img: "./assets/images/mam-com-gia-dinh.jpg",
    hasPeanut: false,
    hasSoy: true,
    hasPork: true
  }
];

const POSTCARDS_DATA = [
  {
    num: 1,
    time: "Day 1 · 15:00",
    titleVi: "Cổng làng Mông Phụ",
    titleEn: "After 4PM at the Mông Phụ Gate",
    img: "./assets/images/postcard-01-mong-phu.png",
    capVi: "Bưu thiếp 01: After 4PM at the Mông Phụ Gate - Chào một người dân trên đường dạo làng với câu “Chào bác!”.",
    capEn: "Postcard 01: After 4PM at the Mông Phụ Gate - Greet one villager you meet on the walk with “Chào bác!”."
  },
  {
    num: 2,
    time: "Day 1 · 16:30",
    titleVi: "Gian bếp nhà chủ",
    titleEn: "After 4PM in the Family Kitchen",
    img: "./assets/images/postcard-02-kitchen.png",
    capVi: "Bưu thiếp 02: After 4PM in the Family Kitchen - Cùng gia chủ chuẩn bị thịt quay đòn lá ổi non và nói “Ngon quá!”.",
    capEn: "Postcard 02: After 4PM in the Family Kitchen - Help prepare thịt quay đòn and tell your host what you liked most."
  },
  {
    num: 3,
    time: "Day 1 · 19:30",
    titleVi: "Đêm đèn lồng dưới gốc đa",
    titleEn: "After Dark Under the Banyan Tree",
    img: "./assets/images/postcard-03-banyan.png",
    capVi: "Bưu thiếp 03: After Dark Under the Banyan Tree - Nghe kể chuyện Phùng Hưng & Ngô Quyền và đặt một câu hỏi cho người kể chuyện.",
    capEn: "Postcard 03: After Dark Under the Banyan Tree - Hear the legend of Phùng Hưng & Ngô Quyền and ask one question."
  },
  {
    num: 4,
    time: "Day 2 · 05:45",
    titleVi: "Bình minh rặng duối cổ",
    titleEn: "Sunrise at the Duối Trees",
    img: "./assets/images/postcard-04-duoi.jpg",
    capVi: "Bưu thiếp 04: Sunrise at the Duối Trees - Đạp xe qua cầu Cam Lâm, đếm số cây duối cổ và kiểm tra đáp án cùng hướng dẫn viên.",
    capEn: "Postcard 04: Sunrise at the Duối Trees - Cycle past Cam Lâm bridge, count the duối trees, and check with your guide."
  },
  {
    num: 5,
    time: "Day 2 · 08:15",
    titleVi: "Buổi sáng tại Chùa Mía",
    titleEn: "Morning at Mía Pagoda",
    img: "./assets/images/postcard-05-mia-pagoda.jpg",
    capVi: "Bưu thiếp 05: Morning at Mía Pagoda - Thưa “Xin phép ạ.”, ăn mặc kín đáo và hỏi phép trước khi chụp ảnh.",
    capEn: "Postcard 05: Morning at Mía Pagoda - Say “Xin phép ạ.”, dress respectfully, and ask permission before taking a photo."
  },
  {
    num: 6,
    time: "Day 2 · 09:30",
    titleVi: "Trải nghiệm Chè lam & Tương",
    titleEn: "Hands-On: Chè Lam and Tương",
    img: "./assets/images/postcard-06-che-lam.jpg",
    capVi: "Bưu thiếp 06: Hands-On: Chè Lam and Tương - Cùng nghệ nhân ép chè lam, thăm sân chum tương và nói “Cảm ơn bác!”.",
    capEn: "Postcard 06: Hands-On: Chè Lam and Tương - Press chè lam, visit the tương courtyard, and thank the artisan with “Cảm ơn bác!”."
  }
];

let currentLang = "vi";
let stampedSet = new Set();

// ==========================================================================
// INTERSECTION OBSERVER FOR ACCESSIBLE PROGRESSIVE REVEALS
// ==========================================================================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

function observeRevealElements(root = document) {
  root.querySelectorAll(".reveal, .reveal-item").forEach((el, idx) => {
    if (el.classList.contains("reveal-item") && !el.style.getPropertyValue("--reveal-delay")) {
      el.style.setProperty("--reveal-delay", `${(idx % 6) * 55}ms`);
    }
    revealObserver.observe(el);
  });
}

// ==========================================================================
// RENDER DYNAMIC SECTIONS
// ==========================================================================
function renderTimeline(filterDay = "all") {
  const container = document.getElementById("timelineContainer");
  if (!container) return;

  let html = "";
  let lastDay = "";

  ITINERARY_DATA.forEach((stop, idx) => {
    if (filterDay !== "all" && stop.day !== filterDay) return;

    if (stop.day !== lastDay) {
      lastDay = stop.day;
      const dayTitle = stop.day === "day1"
        ? (currentLang === "vi" ? "Ngày 1 · Chiều muộn và Đêm (13:00 – 21:00)" : "Day 1 · Late Afternoon & Night (13:00 – 21:00)")
        : (currentLang === "vi" ? "Ngày 2 · Bình minh và Làng nghề (05:45 – 15:00)" : "Day 2 · Dawn & Village Crafts (05:45 – 15:00)");
      html += `<div class="day-divider reveal-item"><span>${dayTitle}</span></div>`;
    }

    const mediaClass = stop.photos.length >= 4 ? "multi-4"
      : stop.photos.length === 3 ? "multi-3"
      : stop.photos.length === 2 ? "multi-2" : "";

    const photosHtml = stop.photos.map(p => `
      <figure class="scene-photo photo-trigger"
              data-src="${p.src}"
              data-caption-vi="${p.capVi}"
              data-caption-en="${p.capEn}">
        <img src="${p.src}" alt="${currentLang === "vi" ? p.capVi : p.capEn}" loading="lazy" />
        <figcaption>${currentLang === "vi" ? p.capVi : p.capEn}</figcaption>
      </figure>
    `).join("");

    const stopLabel = currentLang === "vi" ? `CHẶNG ${stop.num}` : `STOP ${stop.num}`;

    html += `
      <article class="scene-band reveal-item ${idx % 2 === 1 ? "reverse-layout" : ""}" data-day="${stop.day}">
        <div class="scene-time-col">
          <span class="scene-clock">${stop.time}</span>
          <span class="scene-code">${stopLabel}</span>
          ${stop.stamp ? `<span class="postcard-badge">${stop.stamp} ${currentLang === "vi" ? "Chữ ký bưu thiếp" : "Postcard Signature"}</span>` : ""}
        </div>

        <div class="scene-copy-col">
          <h3>${currentLang === "vi" ? stop.titleVi : stop.titleEn}</h3>
          <p>${currentLang === "vi" ? stop.descVi : stop.descEn}</p>
          ${stop.phrase ? `<div class="scene-phrase">${stop.phrase}</div>` : ""}
        </div>

        <div class="scene-media-col ${mediaClass}">
          ${photosHtml}
        </div>
      </article>
    `;
  });

  container.innerHTML = html;
  observeRevealElements(container);
  bindLightboxTriggers();
}

function renderStories() {
  const container = document.getElementById("storiesContainer");
  if (!container) return;

  container.innerHTML = STORIES_DATA.map((st, idx) => `
    <article class="story-spread reveal-item ${idx % 2 === 1 ? "flipped" : ""}">
      <figure class="story-media photo-trigger"
              data-src="${st.img}"
              data-caption-vi="${st.capVi}"
              data-caption-en="${st.capEn}">
        <img src="${st.img}" alt="${currentLang === "vi" ? st.capVi : st.capEn}" loading="lazy" />
        <figcaption>${currentLang === "vi" ? st.capVi : st.capEn}</figcaption>
      </figure>

      <div class="story-body">
        <span class="story-num">STORY ${st.num}</span>
        <h3>${currentLang === "vi" ? st.titleVi : st.titleEn}</h3>
        <p>${currentLang === "vi" ? st.bodyVi : st.bodyEn}</p>
        <div class="ask-host-box">
          <span>${currentLang === "vi" ? "HỎI CHUYỆN GIA CHỦ · ASK YOUR HOST" : "ASK YOUR HOST · HỎI CHUYỆN GIA CHỦ"}</span>
          <p>“${currentLang === "vi" ? st.askVi : st.askEn}”</p>
        </div>
      </div>
    </article>
  `).join("");
  observeRevealElements(container);
  bindLightboxTriggers();
}

function renderCulinary(dietFilter = "all") {
  const grid = document.getElementById("culinaryGrid");
  if (!grid) return;

  grid.innerHTML = CULINARY_DATA.map(dish => {
    let hide = false;
    if (dietFilter === "no-peanut" && dish.hasPeanut) hide = true;
    if (dietFilter === "no-soy" && dish.hasSoy) hide = true;
    if (dietFilter === "no-pork" && dish.hasPork) hide = true;

    return `
      <article class="dish-card reveal-item" ${hide ? "hidden" : ""}>
        <figure class="dish-photo photo-trigger"
                data-src="${dish.img}"
                data-caption-vi="${dish.nameVi} - ${dish.descVi}"
                data-caption-en="${dish.nameEn} - ${dish.descEn}">
          <img src="${dish.img}" alt="${currentLang === "vi" ? dish.nameVi : dish.nameEn}" loading="lazy" />
        </figure>
        <div class="dish-content">
          <h3>${currentLang === "vi" ? dish.nameVi : dish.nameEn}</h3>
          <p>${currentLang === "vi" ? dish.descVi : dish.descEn}</p>
          <div class="dish-ingredients">${currentLang === "vi" ? dish.ingVi : dish.ingEn}</div>
        </div>
      </article>
    `;
  }).join("");
  observeRevealElements(grid);
  bindLightboxTriggers();
}

function renderPostcards() {
  const grid = document.getElementById("postcardsGrid");
  if (!grid) return;

  grid.innerHTML = POSTCARDS_DATA.map(card => {
    const isStamped = stampedSet.has(card.num);
    const title = currentLang === "vi" ? card.titleVi : card.titleEn;
    return `
      <article class="a6-card reveal-item ${isStamped ? "stamped" : ""}" data-card-num="${card.num}">
        <figure class="a6-artwork-frame photo-trigger"
                data-src="${card.img}"
                data-caption-vi="${card.capVi}"
                data-caption-en="${card.capEn}">
          <img src="${card.img}" alt="Postcard 0${card.num}: ${title}" loading="lazy" />
        </figure>

        <div class="a6-card-footer">
          <div class="a6-meta-line">
            <span class="a6-num">POSTCARD 0${card.num}</span>
            <span>·</span>
            <span>${card.time}</span>
            ${isStamped ? `<span class="a6-signed-tag">${currentLang === "vi" ? "Đã ký" : "Signed"}</span>` : ""}
          </div>

          <button type="button" class="stamp-action-btn" data-toggle-stamp="${card.num}">
            ${isStamped
              ? (currentLang === "vi" ? "✓ Đã nhận chữ ký dân làng" : "✓ Signed by Villager")
              : (currentLang === "vi" ? "Hoàn thành nhiệm vụ & Ký tên" : "Complete Mission & Sign")}
          </button>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll("[data-toggle-stamp]").forEach(btn => {
    btn.addEventListener("click", () => {
      const num = Number(btn.getAttribute("data-toggle-stamp"));
      if (stampedSet.has(num)) {
        stampedSet.delete(num);
      } else {
        stampedSet.add(num);
      }
      updatePassportState();
    });
  });

  observeRevealElements(grid);
  bindLightboxTriggers();
}

function updatePassportState() {
  const count = stampedSet.size;
  const headerCount = document.getElementById("headerStampCount");
  const progressText = document.getElementById("passportProgressText");
  const progressFill = document.getElementById("passportProgressFill");

  if (headerCount) headerCount.textContent = `${count}/6`;
  if (progressText) {
    progressText.textContent = currentLang === "vi"
      ? `${count} / 6 chữ ký${count === 6 ? " - Đủ điều kiện Dân làng Danh dự!" : ""}`
      : `${count} / 6 signatures${count === 6 ? " - Honorary Villager Unlocked!" : ""}`;
  }
  if (progressFill) {
    progressFill.style.width = `${(count / 6) * 100}%`;
  }

  document.querySelectorAll(".cert-seal").forEach(seal => {
    const id = Number(seal.getAttribute("data-seal"));
    seal.classList.toggle("active", stampedSet.has(id));
  });

  renderPostcards();
}

// ==========================================================================
// BILINGUAL SWITCHER
// ==========================================================================
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });

  document.querySelectorAll("[data-vi][data-en]").forEach(el => {
    const val = el.getAttribute(lang === "vi" ? "data-vi" : "data-en");
    if (val) el.innerHTML = val;
  });

  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn) {
    backToTopBtn.setAttribute("aria-label", lang === "vi" ? "Lên đầu trang" : "Back to top");
  }

  const activeDay = document.querySelector(".filter-pill.active")?.getAttribute("data-day-filter") || "all";
  const activeDiet = document.querySelector(".diet-pill.active")?.getAttribute("data-diet") || "all";

  renderTimeline(activeDay);
  renderStories();
  renderCulinary(activeDiet);
  updatePassportState();
}

// ==========================================================================
// LIGHTBOX GALLERY
// ==========================================================================
let lightboxItems = [];
let lightboxIndex = 0;

function bindLightboxTriggers() {
  const triggers = Array.from(document.querySelectorAll(".photo-trigger"));
  lightboxItems = triggers.map(el => ({
    src: el.getAttribute("data-src"),
    caption: el.getAttribute(currentLang === "vi" ? "data-caption-vi" : "data-caption-en") || ""
  }));

  triggers.forEach((el, idx) => {
    el.onclick = () => openLightbox(idx);
  });
}

function openLightbox(index) {
  const modal = document.getElementById("photoLightbox");
  const img = document.getElementById("lightboxImg");
  const cap = document.getElementById("lightboxCaption");
  if (!modal || !lightboxItems.length) return;

  lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
  img.src = lightboxItems[lightboxIndex].src;
  img.alt = lightboxItems[lightboxIndex].caption;
  cap.textContent = lightboxItems[lightboxIndex].caption;
  modal.hidden = false;
}

function closeLightbox() {
  const modal = document.getElementById("photoLightbox");
  if (modal) modal.hidden = true;
}

// ==========================================================================
// INITIALIZATION
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  renderTimeline("all");
  renderStories();
  renderCulinary("all");
  updatePassportState();

  // Language switcher
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  // Home logo smooth scroll to top
  const homeLogoLink = document.getElementById("homeLogoLink");
  const menuBtn = document.getElementById("mobileMenuBtn");
  const nav = document.getElementById("primaryNav");

  homeLogoLink?.addEventListener("click", (e) => {
    e.preventDefault();
    if (nav && nav.classList.contains("open")) {
      nav.classList.remove("open");
      menuBtn?.setAttribute("aria-expanded", "false");
    }
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  });

  // Responsive Mobile Menu
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }));
    document.addEventListener("click", (e) => {
      if (nav.classList.contains("open") && !nav.contains(e.target) && !menuBtn.contains(e.target)) {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Scroll-Triggered Circular Arrow-Only Back-to-Top Button
  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn) {
    const toggleBackToTop = () => {
      const show = window.scrollY > 380;
      backToTopBtn.classList.toggle("is-visible", show);
      backToTopBtn.setAttribute("aria-hidden", String(!show));
    };
    window.addEventListener("scroll", toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTopBtn.addEventListener("click", () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    });
  }

  // Timeline Day Filter
  document.querySelectorAll(".filter-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      renderTimeline(pill.getAttribute("data-day-filter"));
    });
  });

  // Map Directory Tabs
  document.querySelectorAll(".dir-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".dir-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const target = tab.getAttribute("data-dir");
      document.getElementById("dirPanelHamlets").classList.toggle("active", target === "hamlets");
      document.getElementById("dirPanelRoute").classList.toggle("active", target === "route");
      document.getElementById("dirPanelHouses").classList.toggle("active", target === "houses");
    });
  });

  // Culinary Allergen Filter
  document.querySelectorAll(".diet-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".diet-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      renderCulinary(pill.getAttribute("data-diet"));
    });
  });

  // Stamp All / Reset
  document.getElementById("stampAllBtn")?.addEventListener("click", () => {
    [1, 2, 3, 4, 5, 6].forEach(n => stampedSet.add(n));
    updatePassportState();
  });

  document.getElementById("resetStampsBtn")?.addEventListener("click", () => {
    stampedSet.clear();
    updatePassportState();
  });

  // Live Certificate Name & Date
  const nameInput = document.getElementById("villagerNameInput");
  const nameDisplay = document.getElementById("certRecipientDisplay");
  const dateDisplay = document.getElementById("certDateDisplay");
  if (dateDisplay) {
    const now = new Date();
    dateDisplay.textContent = now.toLocaleDateString("vi-VN");
  }
  nameInput?.addEventListener("input", () => {
    const v = nameInput.value.trim();
    nameDisplay.textContent = v || "____________________";
  });

  document.getElementById("printCertBtn")?.addEventListener("click", () => {
    window.print();
  });

  // Seventh Postcard Mode & Save
  document.querySelectorAll('input[name="seventhMode"]').forEach(radio => {
    radio.addEventListener("change", () => {
      const tag = document.getElementById("seventhDeliveryTag");
      if (tag) {
        tag.textContent = radio.value === "future" ? "POSTED 1 YEAR LATER" : "POSTED NOW";
      }
    });
  });

  document.getElementById("saveSeventhBtn")?.addEventListener("click", () => {
    const toVal = document.getElementById("seventhToInput").value.trim() || "Bạn đồng hành";
    const mode = document.querySelector('input[name="seventhMode"]:checked')?.value;
    const toast = document.getElementById("seventhSavedFeedback");
    toast.textContent = currentLang === "vi"
      ? `✓ Đã lưu bưu thiếp thứ 7 gửi "${toVal}" (${mode === "future" ? "hẹn gửi lại sau 1 năm" : "gửi ngay tại buổi chia tay 12:15"}).`
      : `✓ Saved seventh postcard to "${toVal}" (${mode === "future" ? "scheduled for 1 year later" : "posted at the 12:15 farewell"}).`;
  });

  // Pre-Trip Form Submission
  document.getElementById("pretripForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("guestName").value.trim();
    const contact = document.getElementById("guestContact").value.trim();
    const date = document.getElementById("departDate").value;
    const mobility = document.getElementById("mobilityChoice").selectedOptions[0].textContent;
    const notes = document.getElementById("guestNotes").value.trim();
    const allergies = Array.from(document.querySelectorAll('input[name="dietNote"]:checked')).map(c => c.value);

    const box = document.getElementById("formResultBox");
    box.hidden = false;
    box.innerHTML = `
      <strong>${currentLang === "vi" ? "Phiếu đăng ký & khẩu phần đã sẵn sàng:" : "Pre-Trip Dietary & Booking Summary Ready:"}</strong>
      <p style="margin:6px 0 0;">
        • <b>Khách:</b> ${name} (${contact})<br/>
        • <b>Ngày khởi hành:</b> ${date} · <b>Sáng Ngày 2:</b> ${mobility}<br/>
        • <b>Dị ứng / Khẩu phần:</b> ${allergies.length ? allergies.join(", ") : "Không có lưu ý đặc biệt"}<br/>
        ${notes ? `• <b>Ghi chú:</b> ${notes}` : ""}
      </p>
    `;
  });

  // Lightbox controls
  document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
  document.getElementById("lightboxBackdrop")?.addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev")?.addEventListener("click", () => openLightbox(lightboxIndex - 1));
  document.getElementById("lightboxNext")?.addEventListener("click", () => openLightbox(lightboxIndex + 1));
  document.addEventListener("keydown", (e) => {
    const modal = document.getElementById("photoLightbox");
    if (!modal || modal.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(lightboxIndex - 1);
    if (e.key === "ArrowRight") openLightbox(lightboxIndex + 1);
  });

  // Initialize IntersectionObserver reveals across document
  observeRevealElements(document);
});
