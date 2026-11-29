const calcul = (event) => {
  event.preventDefault();
  let nom = document.getElementById("nom").value;
  console.log(nom);

  let premierNombre = Number(document.getElementById("premierNombre").value);
  let secondNombre = Number(document.getElementById("secondNombre").value);
  let operation = document.getElementById("operation").value;
  let initiales = document.getElementById("initiales");
  let resultElement = document.getElementById("result");
  let result;
  let resultSentence;

  if (operation === "add") {
    result = add(premierNombre, secondNombre);
    resultSentence = `${nom}, la somme de ${premierNombre} et de ${secondNombre} est ${result}.`;
  } else if (operation == "sub") {
    result = sub(premierNombre, secondNombre);
    resultSentence = `${nom}, la substraction de ${premierNombre} par ${secondNombre} est ${result}.`;
  } else if (operation == "divide") {
    result = div(premierNombre, secondNombre);
    resultSentence = `${nom}, la division de ${premierNombre} par ${secondNombre} est ${result}.`;
  } else if (operation == "multiply") {
    result = multiply(premierNombre, secondNombre);
    resultSentence = `${nom}, la multiplication de ${premierNombre} et de ${secondNombre} est ${result}.`;
  } else {
    result = modulo(premierNombre, secondNombre);
    resultSentence = `${nom}, la modulo de ${premierNombre} par ${secondNombre} est ${result}.`;
  }
  let nameAndResult = `${nom} ${result}`;

  //   longueur d'une length
  console.log(nameAndResult.length);

  //Initiale
  let firstnameAndLastName = nom.split(" ");
  console.log(firstnameAndLastName);
  let prenomInit = firstnameAndLastName[0][0];
  let nomInit = firstnameAndLastName[1][0];
  let init = `${prenomInit}${nomInit}`;

  nameAndResult = `${init} ${result}`;
  initiales.innerText = init;
  resultElement.innerText = resultSentence;
};

const add = (num1, num2) => {
  let sum = num1 + num2;
  return sum;
};

const sub = (num1, num2) => {
  let diff = num1 - num2;
  return diff;
};

const div = (num1, num2) => {
  if (num2 == 0) {
    return 0;
  }
  let div = num1 / num2;
  return div;
};

const multiply = (num1, num2) => {
  let product = num1 * num2;
  return product;
};

const modulo = (num1, num2) => {
  let modulo = num1 % num2;
  return modulo;
};
