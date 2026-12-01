document.addEventListener("DOMContentLoaded", () => {
    const priceInput = document.getElementById('price');
    const countInput = document.getElementById('count');
    const deliveryInput = document.getElementById('delivery');
    const totalSpan = document.getElementById('total');
    // 2. СОЗДАЁМ ФУНКЦИЮ ПОДСЧЁТА (НАШУ ФОРМУЛУ)
    // Функция — это инструкция, которую компьютер выполнит, когда мы её позовём.
    function calculate() {
        // Берём текст из ячеек (.value) и превращаем его в настоящие числа с помощью Number().
        // Если ячейка пустая, Number("") превратит её в 0, чтобы формула не сломалась.
        const price = Number(priceInput.value);
        const count = Number(countInput.value);
        const delivery = Number(deliveryInput.value);
        // САМА ФОРМУЛА: Цена умножить на Количество плюс Доставка
        const result = (price * count) + delivery;
        // Записываем полученный результат внутрь тега <span id="total"> на странице
        totalSpan.textContent = result;
    }
    // 3. ЗАСТАВЛЯЕМ КАЛЬКУЛЯТОР СЧИТАТЬ АВТОМАТИЧЕСКИ
    // addEventListener('input', calculate) означает: "Следи за ячейкой. Как только пользователь
    // нажмёт клавишу или изменит число (событие 'input'), сразу запусти функцию calculate".
    priceInput.addEventListener('input', calculate);
    countInput.addEventListener('input', calculate);
    deliveryInput.addEventListener('input', calculate);
    
    
    window.addEventListener("resize", updateCarousel);
});