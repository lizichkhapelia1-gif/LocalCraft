// 1. 15 მეწარმის მონაცემთა ბაზა
const artisansData = {
    ani: {
        name: "ანი ბერიძე",
        category: "კერამიკა",
        bio: "ანი ბერიძე უკვე 6 წელია მუშაობს თიხაზე. მისი მიზანია ძველი ქართული ტრადიციული კერამიკის ფორმების გაცოცხლება და თანამედროვე, ყოველდღიურ ცხოვრებაში გადმოტანა. თითოეული ნივთი მზადდება ხელით და იღებება ნატურალური საღებავებით.",
        location: "თბილისი, პლეხანოვი",
        phone: "+995 555 12 34 56",
        hours: "10:00 - 19:00 (ორშ-შაბ)",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400",
        products: [
            { name: "ყავის ჭიქების ნაკრები", price: "50 ₾", img: "yavischikebi.jpg" },
            { name: "დეკორატიული ლარნაკი", price: "75 ₾", img: "OIP.jpg" }
        ]
    },
    giorgi: {
        name: "გიორგი კაპანაძე",
        category: "ტყავი",
        bio: "გიორგი ხელნაკეთ ტყავის აქსესუარებს ამზადებს მაღალი ხარისხის მასალით. მისი ნამუშევრები გამოირჩევა გამძლეობითა და მინიმალისტური, კლასიკური დიზაინით.",
        location: "ქუთაისი, ცენტრი",
        phone: "+995 555 23 45 67",
        hours: "09:00 - 18:00 (ორშ-პარ)",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        products: [
            { name: "ტყავის საფულე გრავირებით", price: "60 ₾", img: "wallet.jpg" },
            { name: "კლასიკური ტყავის ქამარი", price: "45 ₾", img: "qamari.jpg" }
        ]
    },
    nino: {
        name: "ნინოს ჩირები",
        category: "ტკბილეული",
        bio: "ტრადიციული მეთოდებითა და ყოველგვარი დანამატების გარეშე დამზადებული ნატურალური ქართული ჩირი, ჩურჩხელა და ტყლაპი პირდაპირ კახეთის ბაღებიდან.",
        location: "თელავი, კახეთი",
        phone: "+995 555 34 56 78",
        hours: "08:00 - 20:00 (ყოველდღე)",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400",
        products: [
            { name: "ასორტი ჩირის ნაკრები", price: "25 ₾", img: "chiri.jpg" }
        ]
    },
    irakli: {
        name: "ირაკლის სახელოსნო",
        category: "კერამიკა",
        bio: "ირაკლი სპეციალიზებულია ტრადიციულ ქართულ საოჯახო კერამიკაზე. მისი მოხატული დოქები და ქვევრები ნებისმიერ ინტერიერს განსაკუთრებულ ელფერს სძენს.",
        location: "მცხეთა",
        phone: "+995 555 45 67 89",
        hours: "10:00 - 18:00 (სამშ-კვირ)",
        avatar: "https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        products: [
            { name: "თიხის ტრადიციული ქვევრი", price: "120 ₾", img: "kvevri.jpg" }
        ]
    },
    levani: {
        name: "ლევანის ტყავი",
        category: "ტყავი",
        bio: "პრემიუმ ხარისხის ნატურალური ტყავისგან დამზადებული ზურგჩანთები და სამგზავრო ჩანთები, რომლებიც შექმნილია ხანგრძლივი მოგზაურობისთვის.",
        location: "ბათუმი",
        phone: "+995 555 56 78 90",
        hours: "11:00 - 20:00 (ორშ-შაბ)",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400",
        products: [
            { name: "ტყავის ხელნაკეთი ზურგჩანთა", price: "180 ₾", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=400" }
        ]
    },
    tamari: {
        name: "თამარის შოკოლადი",
        category: "ტკბილეული",
        bio: "ხელნაკეთი შოკოლადები ნატურალური ხილის შიგთავსით, თხილითა და სანელებლებით. საუკეთესო არჩევანი ნამდვილი გურმანებისთვის.",
        location: "თბილისი, საბურთალო",
        phone: "+995 555 67 89 01",
        hours: "10:00 - 19:00 (ორშ-პარ)",
        avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400",
        products: [
            { name: "შოკოლადის ფილა ხილით", price: "15 ₾", img: "https://images.unsplash.com/photo-1511381939415-e44015466834?q=80&w=400" }
        ]
    },
    elene: {
        name: "ელენეს თიხა",
        category: "კერამიკა",
        bio: "თანამედროვე, აბსტრაქტული და მინიმალისტური დიზაინის მქონე კერამიკული ლარნაკები და სახლის დეკორაციები ელენესგან.",
        location: "თბილისი, ვაკე",
        phone: "+995 555 78 90 12",
        hours: "12:00 - 20:00 (ორშ-შაბ)",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400",
        products: [
            { name: "თანამედროვე ლარნაკი", price: "90 ₾", img: "OIP.jpg" }
        ]
    },
    dato: {
        name: "დათოს აქსესუარები",
        category: "ტყავი",
        bio: "დათო ამზადებს ტყავის უმაღლესი ხარისხის ქამრებს, საათის სამაჯურებსა და მცირე აქსესუარებს, რომლებიც საუკეთესო საჩუქარია მამაკაცებისთვის.",
        location: "რუსთავი",
        phone: "+995 555 89 01 23",
        hours: "09:00 - 19:00 (ორშ-შაბ)",
        avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400",
        products: [
            { name: "ტყავის საათის სამაჯური", price: "35 ₾", img: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=400" }
        ]
    },
    eko: {
        name: "ეკოს მურაბები",
        category: "ტკბილეული",
        bio: "ნამდვილი, სახლში მოხარშული ქართული ხილის მურაბები და ჯემები საუკუნოვანი, ოჯახური რეცეპტების დაცვით.",
        location: "გორი, შიდა ქართლი",
        phone: "+995 555 90 12 34",
        hours: "09:00 - 18:00 (ყოველდღე)",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400",
        products: [
            { name: "კაკლის მურაბა", price: "18 ₾", img: "murabebi.jpg" }
        ]
    },
    sandro: {
        name: "სანდროს კერამიკა",
        category: "კერამიკა",
        bio: "ფერადი, ხალისიანი და პრაქტიკული ყოველდღიური სადილის ჭურჭლის ნაკრებები, რომლებიც თქვენს სამზარეულოს გააფერადებს.",
        location: "თბილისი, ჩუღურეთი",
        phone: "+995 555 01 23 45",
        hours: "10:00 - 19:00 (ორშ-პარ)",
        avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=400",
        products: [
            { name: "ფერადი ფიალების ნაკრები", price: "65 ₾", img: "ceramic.jpg" }
        ]
    },
    craftleather: {
        name: "CraftLeather",
        category: "ტყავი",
        bio: "პრემიუმ ხარისხის საოფისე და ლეპტოპის ჩანთები ნატურალური ტყავისგან, საქმიანი ადამიანებისთვის.",
        location: "თბილისი, საბურთალო",
        phone: "+995 555 11 22 33",
        hours: "10:00 - 19:00 (ორშ-შაბ)",
        avatar: "https://plus.unsplash.com/premium_photo-1682096252599-e8536cd97d2b?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        products: [
            { name: "ტყავის ჩანთა ლეპტოპისთვის", price: "220 ₾", img: "leptopischanta.jpg" }
        ]
    },
    mariami: {
        name: "მარიამის თაფლი",
        category: "ტკბილეული",
        bio: "ეკოლოგიურად სუფთა ალპური ზონის ნატურალური თაფლი მაღალმთიანი რაჭიდან, მეფუტკრეობის საუკეთესო წესების დაცვით.",
        location: "ამბროლაური, რაჭა",
        phone: "+995 555 22 33 44",
        hours: "08:00 - 21:00 (ყოველდღე)",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400",
        products: [
            { name: "მაისის თაფლი (1კგ)", price: "30 ₾", img: "tapli.jpg" }
        ]
    },
    sofo: {
        name: "სოფოს სტუდია",
        category: "კერამიკა",
        bio: "ორიგინალური, ემოციური და ზღაპრული პერსონაჟების ხელნაკეთი დეკორატიული ფიგურები, რომლებიც თქვენს სახლში სიმყუდროვეს შექმნიან.",
        location: "თბილისი, ორთაჭალა",
        phone: "+995 555 33 44 55",
        hours: "11:00 - 19:00 (სამშ-შაბ)",
        avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400",
        products: [
            { name: "დეკორატიული ანგელოზი", price: "40 ₾", img: "angel.jpg" }
        ]
    },
    giorgi_shop: {
        name: "გიორგის სახელოსნო",
        category: "ტყავი",
        bio: "მინიმალისტური და თხელი ტყავის ქარდჰოლდერები მათთვის, ვისაც მხოლოდ ბარათების ტარება უყვარს. კომფორტული და კომპაქტური.",
        location: "ზუგდიდი",
        phone: "+995 555 44 55 66",
        hours: "10:00 - 18:00 (ორშ-პარ)",
        avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400",
        products: [
            { name: "ტყავის მინიმალისტური ქარდჰოლდერი", price: "25 ₾", img: "cardholder.jpg" }
        ]
    },
    qartuli_gemo: {
        name: "ქართული გემო",
        category: "ტკბილეული",
        bio: "ტრადიციული კახური თათარითა და ნიგვზით დამზადებული ჩურჩხელები, ხილის ნატურალური ტყლაპები ყოველგვარი შაქრის გარეშე.",
        location: "სიღნაღი, კახეთი",
        phone: "+995 555 55 66 77",
        hours: "09:00 - 20:00 (ყოველდღე)",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        products: [
            { name: "ნავენახარი ნიგვზის ჩურჩხელა (5ც)", price: "20 ₾", img: "churchxela.jpg" }
        ]
    }
};

// 2. ლინკიდან (URL-იდან) პარამეტრის ამოღება 
const urlParams = new URLSearchParams(window.location.search);
const artisanId = urlParams.get('artisan');

// 3. თუ ასეთი მეწარმე არსებობს მონაცემებში, შევცვალოთ გვერდის კონტენტი
if (artisanId && artisansData[artisanId]) {
    const artisan = artisansData[artisanId];
    
    // ძირითადი ინფორმაციის ჩასმა
    document.getElementById('artisan-name').innerText = artisan.name;
    document.getElementById('artisan-tag').innerText = artisan.category;
    document.getElementById('artisan-bio').innerText = artisan.bio;
    document.getElementById('artisan-location').innerText = artisan.location;
    document.getElementById('artisan-phone').innerText = artisan.phone;
    document.getElementById('artisan-hours').innerText = artisan.hours;
    document.getElementById('artisan-avatar').src = artisan.avatar;
    document.getElementById('artisan-avatar').alt = artisan.name;

    // გალერეის (პროდუქტების) დინამიური გენერაცია
    const galleryGrid = document.getElementById('gallery-grid');
    galleryGrid.innerHTML = ''; 

    artisan.products.forEach(product => {
        const cardHTML = `
            <div class="card">
                <img src="${product.img}" alt="${product.name}" class="card-img">
                <div class="card-content">
                    <h3>${product.name}</h3>
                    <p>ფასი: ${product.price}</p>
                </div>
            </div>
        `;
        galleryGrid.innerHTML += cardHTML;
    });
} else {
    // თუ ლინკში არასწორი სახელი მიუთითეს, გადავიყვანოთ კატალოგზე
    document.getElementById('artisan-name').innerText = "გთხოვთ დაბრუნდეთ კატალოგის გვერდზე";
    document.getElementById('artisan-bio').innerText = "გთხოვთ დაბრუნდეთ კატალოგის გვერდზე.";
}