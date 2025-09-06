function calcularPropina() {
    const totalCuenta = parseFloat(document.getElementById('totalCuenta').value);
    const porcentajePropina = parseFloat(document.getElementById('porcentajePropina').value);
    
    if (isNaN(totalCuenta) || isNaN(porcentajePropina) || totalCuenta <= 0) {
        document.getElementById('resultadoPropina').innerHTML = 'Por favor, ingresa valores válidos.';
        return;
    }
    
    const propina = totalCuenta * (porcentajePropina / 100);
    const totalConPropina = totalCuenta + propina;
    
    const resultado = `
        <p>Propina: $${propina.toFixed(2)}</p>
        <p>Total a pagar: $${totalConPropina.toFixed(2)}</p>
    `;
    document.getElementById('resultadoPropina').innerHTML = resultado;
}

function dividirCuenta() {
    const totalADividir = parseFloat(document.getElementById('totalADividir').value);
    const numeroDePersonas = parseInt(document.getElementById('numeroDePersonas').value);
    
    if (isNaN(totalADividir) || isNaN(numeroDePersonas) || totalADividir <= 0 || numeroDePersonas <= 0) {
        document.getElementById('resultadoDivision').innerHTML = 'Por favor, ingresa valores válidos.';
        return;
    }
    
    const montoPorPersona = totalADividir / numeroDePersonas;
    
    const resultado = `<p>Cada persona debe pagar: $${montoPorPersona.toFixed(2)}</p>`;
    document.getElementById('resultadoDivision').innerHTML = resultado;
}
