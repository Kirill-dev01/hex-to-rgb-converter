import React, { useState } from 'react';

export default function Hex2Rgb() {
    // Состояния
    const [hex, setHex] = useState('');
    const [result, setResult] = useState('rgb(52, 73, 94)'); // Цвет по умолчанию из задания
    const [bgColor, setBgColor] = useState('#34495e'); // Фон по умолчанию

    // Функция для проверки и конвертации HEX в RGB
    const hexToRgb = (hexCode) => {
        // Регулярное выражение для проверки правильного формата (например, #ff0000)
        const regex = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i;
        const match = regex.exec(hexCode);

        if (match) {
            return {
                r: parseInt(match[1], 16),
                g: parseInt(match[2], 16),
                b: parseInt(match[3], 16)
            };
        }
        return null;
    };

    // Обработчик ввода
    const handleChange = (e) => {
        const value = e.target.value;
        setHex(value);

        // Принимаем решение только когда введено 7 символов (включая #)
        if (value.length === 7) {
            const rgbObj = hexToRgb(value);

            if (rgbObj) {
                // Если цвет правильный
                setResult(`rgb(${rgbObj.r}, ${rgbObj.g}, ${rgbObj.b})`);
                setBgColor(value);
            } else {
                // Если формат неверный (ошибка)
                setResult('Ошибка!');
                setBgColor('#ea4b35'); // Красный цвет для ошибки (как на макете)
            }
        }
    };

    return (
        // Меняем цвет фона всего контейнера через inline-стили
        <div className="converter-container" style={{ backgroundColor: bgColor }}>
            <div className="converter-block">
                <input
                    type="text"
                    value={hex}
                    onChange={handleChange}
                    placeholder="#34495e"
                    maxLength="7" // Ограничиваем ввод 7 символами
                />
                <div className="result-block">{result}</div>
            </div>
        </div>
    );
}