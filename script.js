const sortAlgorithm = document.getElementById("sortAlgorithm");
const sortField = document.getElementById("sortField");
const sortBtn = document.getElementById("sortBtn");
const searchType = document.getElementById("searchType");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resetBtn = document.getElementById("resetBtn");
const transactions = [
  {
    id: "TXN00001",
    customer: "Alice Johnson",
    amount: 1200.5,
    date: "2025-04-01",
    type: "credit",
  },
  {
    id: "TXN00002",
    customer: "Bob Smith",
    amount: 850.0,
    date: "2025-04-03",
    type: "debit",
  },
  {
    id: "TXN00003",
    customer: "Charlie Brown",
    amount: 2200.75,
    date: "2025-04-05",
    type: "credit",
  },
  {
    id: "TXN00004",
    customer: "Naruto",
    amount: 2600.0,
    date: "2025-06-25",
    type: "debit",
  },
  {
    id: "TXN00005",
    customer: "Kim Jong Un",
    amount: 9999.22,
    date: "2026-01-01",
    type: "credit",
  },
  {
    id: "TXN00006",
    customer: "Afrizal Ha",
    amount: 1220.5,
    date: "2025-05-04",
    type: "debit",
  },
  {
    id: "TXN00007",
    customer: "Charles Brown",
    amount: 3300.7,
    date: "2026-03-12",
    type: "credit",
  },
  {
    id: "TXN00008",
    customer: "Fortza",
    amount: 69.99,
    date: "2026-05-19",
    type: "credit",
  },
  {
    id: "TXN00009",
    customer: "Nick",
    amount: 1000.65,
    date: "2025-12-01",
    type: "credit",
  },
  {
    id: "TXN00010",
    customer: "Melissa",
    amount: 2200.7,
    date: "2025-06-07",
    type: "credit",
  },
  {
    id: "TXN00011",
    customer: "Melitha",
    amount: 2200.99,
    date: "2024-06-07",
    type: "credit",
  },
  {
    id: "TXN00012",
    customer: "Land Franco",
    amount: 3350.5,
    date: "2025-09-18",
    type: "credit",
  },
  {
    id: "TXN00013",
    customer: "Jensen",
    amount: 1000.5,
    date: "2025-01-01",
    type: "debit",
  },
  {
    id: "TXN00014",
    customer: "Blue Hans",
    amount: 2430.75,
    date: "2025-05-03",
    type: "credit",
  },
  {
    id: "TXN00015",
    customer: "Jonathan",
    amount: 4200.3,
    date: "2025-07-21",
    type: "credit",
  },
  {
    id: "TXN00016",
    customer: "Liantong",
    amount: 2500.4,
    date: "2026-02-13",
    type: "debit",
  },
  {
    id: "TXN00017",
    customer: "Maxhill",
    amount: 6600.8,
    date: "2025-11-10",
    type: "credit",
  },
  {
    id: "TXN00018",
    customer: "Sasuke",
    amount: 899.78,
    date: "2026-04-12",
    type: "credit",
  },
  {
    id: "TXN00019",
    customer: "Bayu",
    amount: 2700.85,
    date: "2025-01-16",
    type: "debit",
  },
  {
    id: "TXN00020",
    customer: "Dicky",
    amount: 2430.95,
    date: "2025-06-27",
    type: "debit",
  },
  {
    id: "TXN00021",
    customer: "Alvin Fernanda",
    amount: 1500.3,
    date: "2024-12-10",
    type: "credit",
  },
  {
    id: "TXN00022",
    customer: "Olvan",
    amount: 2900.75,
    date: "2025-09-05",
    type: "credit",
  },
  {
    id: "TXN00023",
    customer: "Hadis",
    amount: 2700.7,
    date: "2025-04-12",
    type: "credit",
  },
  {
    id: "TXN00024",
    customer: "Dakar",
    amount: 992.11,
    date: "2026-02-14",
    type: "debit",
  },
  {
    id: "TXN00025",
    customer: "Versteven",
    amount: 2850.0,
    date: "2025-11-11",
    type: "credit",
  },
];
const transactionTable = document.getElementById("transactionTable");

function renderTable(data) {
  transactionTable.innerHTML = "";

  data.forEach(function (transaction) {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${transaction.id}</td>
      <td>${transaction.customer}</td>
      <td>${transaction.amount}</td>
      <td>${transaction.date}</td>
      <td>${transaction.type}</td>
    `;

    transactionTable.appendChild(row);
  });
}
renderTable(transactions);

function bubbleSort(arr, field) {
  const sorted = [...arr];

  for (let i = 0; i < sorted.length - 1; i++) {
    for (let j = 0; j < sorted.length - i - 1; j++) {
      let current = sorted[j][field];
      let next = sorted[j + 1][field];

      if (field === "customer") {
        current = current.toLowerCase();
        next = next.toLowerCase();
      }

      if (current > next) {
        let temp = sorted[j];

        sorted[j] = sorted[j + 1];

        sorted[j + 1] = temp;
      }
    }
  }

  return sorted;
}

function quickSort(arr, field) {
  if (arr.length <= 1) {
    return arr;
  }

  const pivot = arr[arr.length - 1];

  const left = [];
  const right = [];

  for (let i = 0; i < arr.length - 1; i++) {
    let current = arr[i][field];
    let pivotValue = pivot[field];

    if (field === "customer") {
      current = current.toLowerCase();
      pivotValue = pivotValue.toLowerCase();
    }

    if (current < pivotValue) {
      left.push(arr[i]);
    } else {
      right.push(arr[i]);
    }
  }

  return [...quickSort(left, field), pivot, ...quickSort(right, field)];
}

sortBtn.addEventListener("click", function () {
  const algorithm = sortAlgorithm.value;

  const field = sortField.value;

  if (!algorithm || !field) {
    alert("Please select algorithm and field");

    return;
  }

  if (algorithm === "bubble") {
    const result = bubbleSort(transactions, field);

    renderTable(result);
  } else if (algorithm === "quick") {
    const result = quickSort(transactions, field);

    renderTable(result);
  }
});

function linearSearch(arr, keyword) {
  const results = [];

  keyword = keyword.toLowerCase();

  for (let i = 0; i < arr.length; i++) {
    const customer = arr[i].customer.toLowerCase();

    if (customer.includes(keyword)) {
      results.push(arr[i]);
    }
  }

  return results;
}

function binarySearch(arr, targetId) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    const currentId = arr[mid].id;

    if (currentId === targetId) {
      return arr[mid];
    }

    if (currentId < targetId) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return null;
}

searchBtn.addEventListener("click", function () {
  const type = searchType.value;

  const query = searchInput.value.trim();

  if (!type || !query) {
    alert("Please select search type and enter a value");

    return;
  }

  if (type === "linear") {
    const results = linearSearch(transactions, query);

    if (results.length === 0) {
      transactionTable.innerHTML = `
        <tr>
          <td colspan="5">
            No transactions found
          </td>
        </tr>
      `;

      return;
    }

    renderTable(results);
  } else if (type === "binary") {
    const sortedById = quickSort(transactions, "id");

    const result = binarySearch(sortedById, query);

    if (!result) {
      transactionTable.innerHTML = `
        <tr>
          <td colspan="5">
            No transactions found
          </td>
        </tr>
      `;

      return;
    }

    renderTable([result]);
  }
});

resetBtn.addEventListener("click", function () {
  searchInput.value = "";

  searchType.value = "";

  renderTable(transactions);
});

searchInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    searchBtn.click();
  }
});
