document.addEventListener("DOMContentLoaded", () => {

    const dayInput = document.getElementById('day');
    const hotelSelect = document.getElementById('hotelSelect');
    const totalSpan = document.getElementById('total');

    function calculate() {

        const days = Math.max(0, Number(dayInput.value)); //?
        const hotelPrice = Number(hotelSelect.value);

        
        const result = days * hotelPrice;

        totalSpan.textContent = result;
    }

    dayInput.addEventListener('input', calculate);
    hotelSelect.addEventListener('change', calculate);
    calculate();
    
    
    window.addEventListener("resize", updateCarousel);
});