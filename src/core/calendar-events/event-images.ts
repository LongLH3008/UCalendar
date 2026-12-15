import type { CalendarEventImage } from "./calendar-event.types";

// Curated event images; thematic illustrations are identified in their alt text.
// Full attribution and transformation details: public/event/sources.json.
export const eventImages = {
	"valentines-day": {
		"src": "/event/valentines-day-6230036333.webp",
		"alt": {
			"vi": "Thiệp Valentine cổ với hình trái tim và hoa",
			"en": "A vintage Valentine greeting card with a heart and flowers"
		},
		"width": 960,
		"height": 540,
		"author": "Upload: Chordboard",
		"license": "Public domain",
		"licenseUrl": "https://commons.wikimedia.org/wiki/File:Antique_Valentine_1909_01.jpg",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Antique_Valentine_1909_01.jpg"
	},
	"international-day-of-happiness": {
		"src": "/event/international-day-of-happiness-254df9bea9.webp",
		"alt": {
			"vi": "Tranh tường mang thông điệp gìn giữ hạnh phúc, minh họa Ngày Quốc tế Hạnh phúc",
			"en": "A mural about caring for happiness, illustrating the International Day of Happiness"
		},
		"width": 960,
		"height": 540,
		"author": "Miguel Angel Masegosa Martínez",
		"license": "CC BY 2.0",
		"licenseUrl": "https://creativecommons.org/licenses/by/2.0",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Felicidad._%22Happiness_...if_you_get_it..._take_care_of_it%22_(33658361418).jpg"
	},
	"april-fools-day": {
		"src": "/event/april-fools-day-ad2977e3c5.webp",
		"alt": {
			"vi": "Mô hình tàu điện ngầm trồi lên mặt đường trong trò đùa Cá tháng Tư tại Copenhagen năm 2001",
			"en": "A staged subway accident for an April Fools’ prank in Copenhagen in 2001"
		},
		"width": 960,
		"height": 540,
		"author": "Lars Andersen",
		"license": "Public domain",
		"licenseUrl": "https://commons.wikimedia.org/wiki/File:Aprilsnar_2001.png",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Aprilsnar_2001.png"
	},
	"world-environment-day": {
		"src": "/event/world-environment-day-146aded368.webp",
		"alt": {
			"vi": "Đôi tay nâng cây non, minh họa việc bảo vệ môi trường",
			"en": "Hands holding a seedling, illustrating environmental protection"
		},
		"width": 960,
		"height": 540,
		"author": "This is a work (CG or photograph) by Danilo Prudêncio Silva . My Flickr .",
		"license": "CC BY-SA 3.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Ecologia.jpg"
	},
	"halloween": {
		"src": "/event/halloween-0131ae658a.webp",
		"alt": {
			"vi": "Bí ngô khắc mặt phát sáng trong dịp Halloween",
			"en": "A glowing carved Halloween pumpkin"
		},
		"width": 960,
		"height": 540,
		"author": "Man vyi",
		"license": "Public domain",
		"licenseUrl": "https://commons.wikimedia.org/wiki/File:Balle-%C3%A0-leunettes_10.jpg",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Balle-%C3%A0-leunettes_10.jpg"
	},
	"christmas-eve": {
		"src": "/event/christmas-eve-146cb57f21.webp",
		"alt": {
			"vi": "Tiểu cảnh Chúa giáng sinh tại Rome, minh họa đêm Giáng sinh",
			"en": "A Nativity scene in Rome illustrating Christmas Eve"
		},
		"width": 960,
		"height": 540,
		"author": "User:Howardhudson",
		"license": "CC BY 2.5",
		"licenseUrl": "https://creativecommons.org/licenses/by/2.5",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Presepe_naples_rome2.jpg"
	},
	"christmas-day": {
		"src": "/event/christmas-day-6d3bb48d3e.webp",
		"alt": {
			"vi": "Cây thông được trang trí mừng Giáng sinh",
			"en": "A decorated Christmas tree"
		},
		"width": 960,
		"height": 540,
		"author": "William Warby",
		"license": "CC BY 2.0",
		"licenseUrl": "https://creativecommons.org/licenses/by/2.0",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:A1_Christmas_Tree_photo.jpg"
	},
	"new-years-eve": {
		"src": "/event/new-years-eve-1776061f86.webp",
		"alt": {
			"vi": "Pháo hoa đón năm mới tại Eberhardzell, Đức",
			"en": "New Year’s Eve fireworks in Eberhardzell, Germany"
		},
		"width": 960,
		"height": 540,
		"author": "Andreas Weith",
		"license": "CC BY-SA 4.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Fireworks_on_New_Year%27s_Eve_in_a_small_Swabian_village_(1),_brightened.jpg"
	},
	"new-year": {
		"src": "/event/new-year-f1074d9f47.webp",
		"alt": {
			"vi": "Pháo hoa chào năm mới 2013 tại Thành phố Mexico",
			"en": "Fireworks welcoming 2013 in Mexico City"
		},
		"width": 960,
		"height": 540,
		"author": "Eneas De Troya from Mexico City, México",
		"license": "CC BY 2.0",
		"licenseUrl": "https://creativecommons.org/licenses/by/2.0",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Mexico_City_New_Years_2013!_(8333128248).jpg"
	},
	"communist-party-founding": {
		"src": "/event/communist-party-founding-1aeb49d12b.webp",
		"alt": {
			"vi": "Biểu tượng búa liềm của Đảng Cộng sản Việt Nam",
			"en": "The hammer and sickle symbol of the Communist Party of Vietnam"
		},
		"width": 960,
		"height": 540,
		"author": "Original work by Eureka287, vector work by Lasse Havelund, final edit by ComradeBlots",
		"license": "Public domain",
		"licenseUrl": "https://commons.wikimedia.org/wiki/File:Communist_Party_of_Vietnam_flag_logo.svg",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Communist_Party_of_Vietnam_flag_logo.svg"
	},
	"international-womens-day": {
		"src": "/event/international-womens-day-562c2c3863.webp",
		"alt": {
			"vi": "Áp phích Ngày Quốc tế Phụ nữ 8/3/1914 kêu gọi quyền bầu cử cho phụ nữ",
			"en": "A March 8, 1914 Women’s Day poster calling for women’s suffrage"
		},
		"width": 960,
		"height": 540,
		"author": "Karl Maria Stadler (1888 – nach 1943)",
		"license": "Public domain",
		"licenseUrl": "https://commons.wikimedia.org/wiki/File:Frauentag_1914_Heraus_mit_dem_Frauenwahlrecht.jpg",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Frauentag_1914_Heraus_mit_dem_Frauenwahlrecht.jpg"
	},
	"labor-day": {
		"src": "/event/labor-day-00e00e8838.webp",
		"alt": {
			"vi": "Tranh khắc sự kiện Haymarket, gắn với lịch sử Ngày Quốc tế Lao động",
			"en": "An engraving of the Haymarket affair associated with the history of International Workers’ Day"
		},
		"width": 960,
		"height": 540,
		"author": "Thure de Thulstrup",
		"license": "Public domain",
		"licenseUrl": "https://commons.wikimedia.org/wiki/File:HaymarketRiot-Harpers.jpg",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:HaymarketRiot-Harpers.jpg"
	},
	"vietnamese-womens-day": {
		"src": "/event/vietnamese-womens-day-70c34aee48.webp",
		"alt": {
			"vi": "Bộ sưu tập áo dài tại Bảo tàng Phụ nữ Việt Nam, minh họa Ngày Phụ nữ Việt Nam",
			"en": "An ao dai collection at the Vietnamese Women’s Museum, illustrating Vietnamese Women’s Day"
		},
		"width": 960,
		"height": 540,
		"author": "Daderot",
		"license": "CC0",
		"licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Ao_dai_collection_-_Vietnamese_Women%27s_Museum_-_Hanoi,_Vietnam_-_DSC04141.JPG"
	},
	"vietnam-culture-day": {
		"src": "/event/vietnam-culture-day-78df178cf8.webp",
		"alt": {
			"vi": "Trống đồng Đông Sơn, di sản văn hóa Việt Nam",
			"en": "A Dong Son bronze drum representing Vietnamese cultural heritage"
		},
		"width": 960,
		"height": 540,
		"author": "Grenouille vert",
		"license": "CC BY-SA 3.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Trong_dong_Dong_Son.jpg"
	},
	"tet": {
		"src": "/event/tet-7e68df941c.webp",
		"alt": {
			"vi": "Gia đình Việt Nam quây quần gói bánh tét đón Tết Nguyên đán",
			"en": "A Vietnamese family gathering to make bánh tét for Lunar New Year"
		},
		"width": 960,
		"height": 540,
		"author": "This is Thảo",
		"license": "CC BY-SA 4.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Tet_holiday_in_Vietnam.jpg"
	},
	"phat-dan": {
		"src": "/event/phat-dan-b1c014c4b0.webp",
		"alt": {
			"vi": "Trang trí mừng lễ Phật Đản tại Sa Đéc",
			"en": "Vesak decorations in Sa Dec, Vietnam"
		},
		"width": 960,
		"height": 540,
		"author": "Petertan",
		"license": "CC BY-SA 3.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Dai_le_vesak_sa_dec.JPG"
	},
	"youth-union-founding": {
		"src": "/event/youth-union-founding-c34aa5340a.webp",
		"alt": {
			"vi": "Cờ Đoàn Thanh niên Cộng sản Hồ Chí Minh",
			"en": "The flag of the Ho Chi Minh Communist Youth Union"
		},
		"width": 960,
		"height": 540,
		"author": "Own work , based on artwork of Huỳnh Văn Thuận",
		"license": "Public domain",
		"licenseUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_HCM_Communist_Youth_Union.svg",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_HCM_Communist_Youth_Union.svg"
	},
	"reunification-day": {
		"src": "/event/reunification-day-29603846b2.webp",
		"alt": {
			"vi": "Băng rôn kỷ niệm ngày 30/4 tại Hà Nội",
			"en": "A Reunification Day banner in Hanoi"
		},
		"width": 960,
		"height": 540,
		"author": "Isderion",
		"license": "CC BY-SA 3.0 de",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Reunification_day_banner.jpg"
	},
	"war-invalids-and-martyrs": {
		"src": "/event/war-invalids-and-martyrs-a0fc3d8cf8.webp",
		"alt": {
			"vi": "Nghĩa trang liệt sĩ Trường Sơn, nơi tưởng niệm các liệt sĩ",
			"en": "Truong Son National Cemetery commemorating fallen soldiers"
		},
		"width": 960,
		"height": 540,
		"author": "Liftold ( thảo luận )",
		"license": "CC BY-SA 3.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Ngh%C4%A9a_trang_li%E1%BB%87t_s%C4%A9_Tr%C6%B0%E1%BB%9Dng_S%C6%A1n.JPG"
	},
	"national-day": {
		"src": "/event/national-day-c94c7d003b.webp",
		"alt": {
			"vi": "Ảnh tư liệu Quảng trường Ba Đình ngày 2/9/1945",
			"en": "An archival photograph of Ba Dinh Square on September 2, 1945"
		},
		"width": 960,
		"height": 540,
		"author": "Unknown author Unknown author",
		"license": "Public domain",
		"licenseUrl": "https://commons.wikimedia.org/wiki/File:Ba_Dinh_Square_September_2nd,_1945.jpg",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Ba_Dinh_Square_September_2nd,_1945.jpg"
	},
	"family-day": {
		"src": "/event/family-day-97caf1b2c5.webp",
		"alt": {
			"vi": "Mẹ và con gái nắm tay trong ngày Tết ở miền Nam, minh họa tình cảm gia đình",
			"en": "A mother and daughter holding hands during Tet in southern Vietnam, illustrating family bonds"
		},
		"width": 960,
		"height": 540,
		"author": "Joyne Pham",
		"license": "CC BY-SA 4.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:M%E1%BB%99t_h%C3%ACnh_%E1%BA%A3nh_trong_ng%C3%A0y_t%E1%BA%BFt_mi%E1%BB%81n_Nam_Vi%E1%BB%87t_Nam.jpg"
	},
	"childrens-day": {
		"src": "/event/childrens-day-3d924af1a2.webp",
		"alt": {
			"vi": "Trẻ em chơi bóng ở Long Phú, Sóc Trăng, minh họa quyền vui chơi của trẻ em",
			"en": "Children playing football in Long Phu, Soc Trang, illustrating children’s right to play"
		},
		"width": 960,
		"height": 540,
		"author": "vi:User:NDS",
		"license": "CC BY-SA 3.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Tr%E1%BA%BB_em_ch%C6%A1i_b%C3%B3ng_%E1%BB%9F_Long_Ph%C3%BA,_S%C3%B3c_Tr%C4%83ng.jpg"
	},
	"han-thuc": {
		"src": "/event/han-thuc-87e500e468.webp",
		"alt": {
			"vi": "Bát bánh chay, món ăn truyền thống dịp Tết Hàn thực",
			"en": "A bowl of bánh chay, a traditional food for the Han Thuc Festival"
		},
		"width": 960,
		"height": 540,
		"author": "Conbo at vi.wikipedia",
		"license": "Public domain",
		"licenseUrl": "https://commons.wikimedia.org/wiki/File:Banhchay.JPG",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Banhchay.JPG"
	},
	"army-and-national-defense-day": {
		"src": "/event/army-and-national-defense-day-33805a4b3c.webp",
		"alt": {
			"vi": "Quân kỳ Quyết thắng của Quân đội nhân dân Việt Nam",
			"en": "The military flag of the Vietnam People’s Army"
		},
		"width": 960,
		"height": 540,
		"author": "Lưu Ly",
		"license": "Public domain",
		"licenseUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_People%27s_Army_of_Vietnam.svg",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_People%27s_Army_of_Vietnam.svg"
	},
	"teachers-day": {
		"src": "/event/teachers-day-c24c5c2937.webp",
		"alt": {
			"vi": "Lớp học tại trường Giồng Ông Tố, minh họa Ngày Nhà giáo Việt Nam",
			"en": "A classroom at Giong Ong To school, illustrating Vietnamese Teachers’ Day"
		},
		"width": 960,
		"height": 540,
		"author": "Phat14082005",
		"license": "CC BY-SA 4.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Classroom_in_Vietnam.jpg"
	},
	"vu-lan": {
		"src": "/event/vu-lan-707182706c.webp",
		"alt": {
			"vi": "Cổng chùa treo băng rôn Vu Lan Thắng Hội năm 2015 tại Hội An",
			"en": "A temple gate with a Vu Lan festival banner in Hoi An in 2015"
		},
		"width": 960,
		"height": 540,
		"author": "Vuong Tri Binh",
		"license": "CC BY-SA 4.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Vu_Lan_Thang_Hoi_in_2015.jpg"
	},
	"august-revolution": {
		"src": "/event/august-revolution-d847914740.webp",
		"alt": {
			"vi": "Ảnh tư liệu Tổng khởi nghĩa tại Bắc Bộ phủ, Hà Nội ngày 19/8/1945",
			"en": "An archival photograph of the uprising at Bac Bo Palace, Hanoi on August 19, 1945"
		},
		"width": 960,
		"height": 540,
		"author": "Vũ Năng An",
		"license": "Public domain",
		"licenseUrl": "https://commons.wikimedia.org/wiki/File:C%C3%A1ch_m%E1%BA%A1ng_th%C3%A1ng_8_b.jpg",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:C%C3%A1ch_m%E1%BA%A1ng_th%C3%A1ng_8_b.jpg"
	},
	"doctors-day": {
		"src": "/event/doctors-day-0d3755f06f.webp",
		"alt": {
			"vi": "Ống nghe y khoa, minh họa Ngày Thầy thuốc Việt Nam",
			"en": "A medical stethoscope illustrating Vietnamese Doctors’ Day"
		},
		"width": 960,
		"height": 540,
		"author": "this version: Sonarpulse . origenal: Huji",
		"license": "Public domain",
		"licenseUrl": "https://commons.wikimedia.org/wiki/File:Stethoscope-2.png",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Stethoscope-2.png"
	},
	"nguyen-tieu": {
		"src": "/event/nguyen-tieu-23a8257658.webp",
		"alt": {
			"vi": "Phố Chợ Lớn trong dịp Tết Nguyên tiêu năm 2011",
			"en": "Cholon streets during the Nguyen Tieu Festival in 2011"
		},
		"width": 960,
		"height": 540,
		"author": "Tri Nguyen from San Jose, United States",
		"license": "CC BY 2.0",
		"licenseUrl": "https://creativecommons.org/licenses/by/2.0",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Tet_Nguyen_Tieu_in_Cholon_(5453242991).jpg"
	},
	"mid-autumn": {
		"src": "/event/mid-autumn-b9aba1dc40.webp",
		"alt": {
			"vi": "Đèn ông sao làm cho trẻ em đón Tết Trung thu tại Kon Tum",
			"en": "Star-shaped lanterns made for children celebrating Mid-Autumn Festival in Kon Tum"
		},
		"width": 960,
		"height": 540,
		"author": "Violetbonmua",
		"license": "CC BY-SA 3.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Star-shaped_lanterns.jpg"
	},
	"kitchen-gods": {
		"src": "/event/kitchen-gods-4e31b60752.webp",
		"alt": {
			"vi": "Tranh Đông Hồ Ông Táo, minh họa lễ tiễn ông Công ông Táo",
			"en": "A Dong Ho folk painting of the Kitchen Gods"
		},
		"width": 960,
		"height": 540,
		"author": "Vietnamese artist",
		"license": "Public domain",
		"licenseUrl": "https://commons.wikimedia.org/wiki/File:Tranh_%C4%90%C3%B4ng_H%E1%BB%93_%C3%94ng_T%C3%A1o.jpg",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Tranh_%C4%90%C3%B4ng_H%E1%BB%93_%C3%94ng_T%C3%A1o.jpg"
	},
	"doan-ngo": {
		"src": "/event/doan-ngo-1238a694de.webp",
		"alt": {
			"vi": "Bánh tro chấm mật mía, món ăn truyền thống dịp Tết Đoan Ngọ",
			"en": "Bánh tro with sugarcane syrup, a traditional food for the Doan Ngo Festival"
		},
		"width": 960,
		"height": 540,
		"author": "Viethavvh ( thảo luận )",
		"license": "CC BY-SA 3.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:B%C3%A1nh_tro_m%E1%BA%ADt_m%C3%ADa.jpg"
	},
	"dien-bien-phu-victory": {
		"src": "/event/dien-bien-phu-victory-134846094c.webp",
		"alt": {
			"vi": "Tượng đài Chiến thắng Điện Biên Phủ",
			"en": "The Dien Bien Phu Victory Monument"
		},
		"width": 960,
		"height": 540,
		"author": "Pilip from Hanoi, Vietnam",
		"license": "CC BY-SA 2.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Dien_Bien_Phu,_statue.jpg"
	},
	"ho-chi-minh-birthday": {
		"src": "/event/ho-chi-minh-birthday-4498951273.webp",
		"alt": {
			"vi": "Chân dung Chủ tịch Hồ Chí Minh năm 1946",
			"en": "A portrait of President Ho Chi Minh in 1946"
		},
		"width": 960,
		"height": 540,
		"author": "Unknown author Unknown author",
		"license": "Public domain",
		"licenseUrl": "https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh_-_1946_Portrait_(cropped).jpg",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh_-_1946_Portrait_(cropped).jpg"
	},
	"hung-kings": {
		"src": "/event/hung-kings-31cad912b0.webp",
		"alt": {
			"vi": "Lăng vua Hùng tại khu di tích Đền Hùng, Phú Thọ",
			"en": "The Hung King Mausoleum at the Hung Temple complex in Phu Tho"
		},
		"width": 960,
		"height": 540,
		"author": "Viethavvh at vi.wikipedia",
		"license": "Public domain",
		"licenseUrl": "https://commons.wikimedia.org/wiki/File:Mausoleum_of_Hung_King.JPG",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:Mausoleum_of_Hung_King.JPG"
	},
	"lunar-new-years-eve": {
		"src": "/event/lunar-new-years-eve-bf1e0191b9.webp",
		"alt": {
			"vi": "Mâm ngũ quả ngày Tết, minh họa lễ cúng giao thừa",
			"en": "A Tet five-fruit tray illustrating Lunar New Year’s Eve offerings"
		},
		"width": 960,
		"height": 540,
		"author": "",
		"license": "Public domain",
		"licenseUrl": "https://commons.wikimedia.org/wiki/File:M%C4%83m_ng%C5%A9_qu%E1%BA%A3_T%E1%BA%BFt.png",
		"sourceUrl": "https://commons.wikimedia.org/wiki/File:M%C4%83m_ng%C5%A9_qu%E1%BA%A3_T%E1%BA%BFt.png"
	}
} satisfies Record<string, CalendarEventImage>;
