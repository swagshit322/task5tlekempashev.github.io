// Калькулятор стоимости заказа
document.addEventListener('DOMContentLoaded', function() {
    const quantityInput = document.getElementById('quantity');
    const productSelect = document.getElementById('product');
    const calculateBtn = document.getElementById('calculateBtn');
    const resultDiv = document.getElementById('result');
    const errorDiv = document.getElementById('quantityError');
    
    const quantityRegex = /^[1-9]\d*$/;
    
    function validateQuantity() {
        const value = quantityInput.value.trim();
        
        if (!quantityRegex.test(value)) {
            errorDiv.style.display = 'block';
            return false;
        }
        
        errorDiv.style.display = 'none';
        return true;
    }
    
    function calculateOrderCost() {
        if (!validateQuantity()) {
            resultDiv.style.display = 'none';
            return;
        }
        
        const quantity = parseInt(quantityInput.value.trim());
        const price = parseInt(productSelect.value);
        const totalCost = quantity * price;
        const productName = productSelect.options[productSelect.selectedIndex].text.split(' - ')[0];
        const formattedCost = totalCost.toLocaleString('ru-RU');
        
        resultDiv.innerHTML = `
            Стоимость заказа: <span style="color: #4CAF50;">${formattedCost} руб.</span><br>
            <small>Товар: ${productName}, Количество: ${quantity}, Цена за единицу: ${price.toLocaleString('ru-RU')} руб.</small>
        `;
        resultDiv.style.display = 'block';
    }
    
    quantityInput.addEventListener('input', validateQuantity);
    calculateBtn.addEventListener('click', calculateOrderCost);
    
    quantityInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            calculateOrderCost();
        }
    });
});