const filterButtons = document.querySelectorAll('.filter-btn');

const productCards = document.querySelectorAll('.product-card');



for (let i = 0; i < filterButtons.length; i++) {

    filterButtons[i].addEventListener('click', function() {

       

        document.querySelector('.filter-btn.active').classList.remove('active');

        this.classList.add('active');



        let filterValue = this.getAttribute('data-filter');



        for (let j = 0; j < productCards.length; j++) {

            let cardCategory = productCards[j].getAttribute('data-category');



            if (filterValue == 'all' || filterValue == cardCategory) {

                productCards[j].style.display = 'block';

            } else {

                productCards[j].style.display = 'none';

            }

        }

    });

} 

