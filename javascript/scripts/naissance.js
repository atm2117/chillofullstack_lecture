const declarations = [
  {
    id: "6b14b53c65ee71a13fca6a26",
    date: "2024-10-02T05:46:38 +04:00",
    child: {
      firstName: "Michelle",
      lastName: "Moody",
      birthDate: "2026-10-05T08:01:15 +04:00",
      gender: "female",
    },
    firstParent: {
      firstName: "Milagros",
      lastName: "Mcbride",
      phone: "+1 (931) 502-2029",
    },
    secondParent: {
      firstName: "Hilary",
      lastName: "Douglas",
      phone: "+1 (991) 528-3523",
    },
    company: {
      name: "ZYPLE",
      address: "737 Pershing Loop, Santel, Oregon, 8734",
    },
  },
  {
    id: "6b14b53c187c5a446a9ee309",
    date: "2014-03-24T11:46:31 +04:00",
    child: {
      firstName: "Mandy",
      lastName: "Conley",
      birthDate: "2025-07-12T12:57:28 +04:00",
      gender: "female",
    },
    firstParent: {
      firstName: "Marilyn",
      lastName: "Howell",
      phone: "+1 (826) 565-3148",
    },
    secondParent: {
      firstName: "Meyers",
      lastName: "Nieves",
      phone: "+1 (884) 401-2150",
    },
    company: {
      name: "EXTRAGEN",
      address: "327 Gem Street, Gibsonia, Texas, 6675",
    },
  },
  {
    id: "6b14b53c757a708737fcc865",
    date: "2024-02-03T10:26:31 +05:00",
    child: {
      firstName: "Gabrielle",
      lastName: "Sanford",
      birthDate: "2023-12-23T06:07:17 +05:00",
      gender: "female",
    },
    firstParent: {
      firstName: "Myra",
      lastName: "Grant",
      phone: "+1 (925) 478-3777",
    },
    secondParent: {
      firstName: "Lane",
      lastName: "Morton",
      phone: "+1 (926) 403-3707",
    },
    company: {
      name: "EXODOC",
      address: "500 Lake Street, Ironton, Montana, 1375",
    },
  },
  {
    id: "6b14b53c105f3bb43f2433bf",
    date: "2023-07-28T01:37:09 +04:00",
    child: {
      firstName: "Vance",
      lastName: "Holden",
      birthDate: "2024-07-11T11:28:07 +04:00",
      gender: "male",
    },
    firstParent: {
      firstName: "Deleon",
      lastName: "Kline",
      phone: "+1 (879) 423-3160",
    },
    secondParent: {
      firstName: "Rich",
      lastName: "Higgins",
      phone: "+1 (916) 576-3977",
    },
    company: {
      name: "FARMAGE",
      address: "507 Hudson Avenue, Hanover, Nebraska, 6483",
    },
  },
  {
    id: "6b14b53c60e244d5fe2c93c8",
    date: "2022-07-18T04:55:40 +04:00",
    child: {
      firstName: "Colon",
      lastName: "Knight",
      birthDate: "2014-06-09T09:51:13 +04:00",
      gender: "male",
    },
    firstParent: {
      firstName: "Odonnell",
      lastName: "Alvarez",
      phone: "+1 (891) 441-3156",
    },
    secondParent: {
      firstName: "Summer",
      lastName: "Robinson",
      phone: "+1 (953) 599-3614",
    },
    company: {
      name: "FUELTON",
      address: "596 Coffey Street, Craig, District Of Columbia, 4070",
    },
  },
  {
    id: "6b14b53cf48a0567d8721bda",
    date: "2026-01-03T06:13:48 +05:00",
    child: {
      firstName: "Blankenship",
      lastName: "Raymond",
      birthDate: "2015-01-10T05:59:28 +05:00",
      gender: "male",
    },
    firstParent: {
      firstName: "Mccall",
      lastName: "Schultz",
      phone: "+1 (912) 460-3328",
    },
    secondParent: {
      firstName: "Mclaughlin",
      lastName: "Pugh",
      phone: "+1 (827) 431-2528",
    },
    company: {
      name: "MELBACOR",
      address: "882 Vandam Street, Johnsonburg, Rhode Island, 958",
    },
  },
  {
    id: "6b14b53c928f1b7f6845b245",
    date: "2021-12-15T10:12:05 +05:00",
    child: {
      firstName: "Wood",
      lastName: "Bryan",
      birthDate: "2014-10-16T04:32:36 +04:00",
      gender: "male",
    },
    firstParent: {
      firstName: "Caroline",
      lastName: "Wilson",
      phone: "+1 (954) 591-3735",
    },
    secondParent: {
      firstName: "Maricela",
      lastName: "Holder",
      phone: "+1 (842) 431-3795",
    },
    company: {
      name: "ENDIPINE",
      address:
        "448 Monitor Street, Belfair, Federated States Of Micronesia, 8813",
    },
  },
];

const showDetails = (id) => {
  const filteredDeclaration = declarations.filter(
    (declaration) => declaration.id === id,
  );
  if (filteredDeclaration.length > 0) {
    console.log(" ======================== ");
    console.log(filteredDeclaration[0]);
    console.log(" ======================== ");
  }
};
const display = () => {
  console.log(declarations);

  const declarationtBody = declarations.map((declaration) => {
    const {
      id,
      date,
      child: { firstName, lastName },
      firstParent: { firstName: fpFirstName, lastName: fpLastName },
      secondParent: { firstName: spFirstName, lastName: spLastName },
    } = declaration;
    const line = `
        <tr>
            <td>${date}</td>
            <td >${lastName}</td>
            <td>${firstName}</td>
            <td>${fpFirstName} ${fpLastName}</td>
            <td>${spFirstName} ${spLastName}</td>
            <td>
              <button type="button" class="btn btn-primary" onclick="showDetails('${id}')">Details</button>
            </td>
        </tr>
    `;
    return line;
  });
  document.getElementById("declaration-table-body").innerHTML =
    declarationtBody.join("");
};
