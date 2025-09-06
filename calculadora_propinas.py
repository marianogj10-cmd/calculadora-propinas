 # Paso 1: Pedir al usuario que ingrese la información

# La función 'input()' nos permite pedir datos al usuario.
# Guardamos el total de la cuenta en una variable llamada 'cuenta'.
# 'float()' convierte el texto que ingresa el usuario en un número con decimales.
cuenta = float(input("Ingresa el total de la cuenta: "))

# Pedimos el porcentaje de propina y lo guardamos en 'porcentaje_propina'.
porcentaje_propina = float(input("Ingresa el porcentaje de propina que deseas dejar (ej. 15 para 15%): "))

# Paso 2: Realizar los cálculos

# Para calcular la propina, multiplicamos el total de la cuenta
# por el porcentaje de propina y lo dividimos por 100.
# Ejemplo: 100 * (15 / 100) = 15
cantidad_propina = cuenta * (porcentaje_propina / 100)

# Para calcular el total final, sumamos la cuenta y la propina.
total_final = cuenta + cantidad_propina

# Paso 3: Mostrar los resultados al usuario

# La función 'print()' nos permite mostrar información en la pantalla.
# Usamos 'f-string' (textos con 'f' al inicio) para insertar variables dentro del texto.
# La función 'round()' nos ayuda a redondear el número a dos decimales.
print(f"La cantidad de propina es: ${round(cantidad_propina, 2)}")
print(f"El total final a pagar es: ${round(total_final, 2)}")