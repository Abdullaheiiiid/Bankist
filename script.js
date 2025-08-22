'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

// Data
const account1 = {
  owner: 'Jonas Schmedtmann',
  user: 'js',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  movementsDates: [
    '2019-11-18T21:31:17.178Z',
    '2019-11-23T07:42:02.383Z',
    '2019-12-23T09:15:04.904Z',
    '2020-01-28T10:17:24.185Z',
    '2020-04-01T14:11:59.604Z',
    '2020-05-08T17:01:17.194Z',
    '2020-05-27T23:36:17.929Z',
    '2025-01-30T01:51:36.790Z',
  ],
  interestRate: 1.2, // %
  pin: 1111,
};

const account2 = {
  owner: 'Jessica Davis',
  user: 'jd',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  movementsDates: [
    '2019-11-01T13:15:33.035Z',
    '2019-11-30T09:48:16.867Z',
    '2019-12-25T06:04:23.907Z',
    '2020-01-25T14:18:46.235Z',
    '2020-02-05T16:33:06.386Z',
    '2020-04-10T14:43:26.374Z',
    '2020-06-25T18:49:59.371Z',
    '2020-07-26T12:01:20.894Z',
  ],
  interestRate: 1.5,
  pin: 2222,
};

const account3 = {
  owner: 'Steven Thomas Williams',
  user: 'stw',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  movementsDates: [
    '2019-10-18T21:31:17.178Z',
    '2019-10-23T07:42:02.383Z',
    '2019-11-23T09:15:04.904Z',
    '2019-12-28T10:17:24.185Z',
    '2020-01-01T14:11:59.604Z',
    '2020-02-08T17:01:17.194Z',
    '2020-05-27T23:36:17.929Z',
    '2020-07-11T10:51:36.790Z',
  ],
  interestRate: 0.7,
  pin: 3333,
};

const account4 = {
  owner: 'Sarah Smith',
  user: 'ss',
  movements: [430, 1000, 700, 50, 90],
  movementsDates: [
    '2019-11-01T13:15:33.035Z',
    '2019-11-30T09:48:16.867Z',
    '2019-12-25T06:04:23.907Z',
    '2020-01-25T14:18:46.235Z',
    '2020-02-05T16:33:06.386Z',
  ],
  interestRate: 1,
  pin: 4444,
};

const accounts = [account1, account2, account3, account4];

// Elements
const account_name = document.querySelector('.account-name');

const user = document.querySelector('.user');
const pin = document.querySelector('.pin');
const done = document.querySelector('.done');

const container = document.querySelector('.container');

const his = document.querySelector('.his');
const total_amount = document.querySelector('.total-amount');

const list = document.querySelector('.list');
const movement = document.querySelector('.movement');
const withdraw = document.querySelector('.withdraw');
const deposit = document.querySelector('.deposit');
const history = document.querySelector('.history');
const amount_money = document.querySelector('.amount-money');

const transfer_input_transfer = document.querySelector(
  '.transfer-input-transfer'
);
const transfer_input_amount = document.querySelector('.transfer-input-amount');
const transfer_next = document.querySelector('.transfer-next');

const loan_input_amount = document.querySelector('.loan_input_amount');
const loan_next = document.querySelector('.loan-next');

const cancel_input_user = document.querySelector('.cancel-input-user');
const cancel_input_pin = document.querySelector('.cancel-input-pin');
const cancel_next = document.querySelector('.cancel-next');

const IN = document.querySelector('.in');
const OUT = document.querySelector('.out');
const interest = document.querySelector('.interest');
const sort = document.querySelector('.sort');

const timer = document.querySelector('.timer');

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

/////////////////////////////////////////////////

let selected_account = accounts[0];
let selected_in_sum = 0;
let selected_out_sum = 0;
let selected_interest_sum = 0;
let selected_sum = 0;
let interval;

const refresh = function () {
  user.value = '';
  pin.value = '';
  transfer_input_transfer.value = '';
  transfer_input_amount.value = '';
  loan_input_amount.value = '';
  cancel_input_pin.value = '';
  cancel_input_user.value = '';
};

const reset = function () {
  account_name.textContent = 'Log in to get started';
  if (!container.classList.contains('hidden'))
    container.classList.add('hidden');
  selected_account = accounts[0];
  selected_in_sum = 0;
  selected_out_sum = 0;
  selected_interest_sum = 0;
  selected_sum = 0;
  refresh();
};
reset();

const log_out_timer = function () {
  const tick = function () {
    if (time === 0) {
      reset();
      clearInterval(interval);
    }
    let min = Math.trunc(time / 60);
    let sec = time % 60;
    timer.textContent = ` ${String(min).padStart(2, 0)}:${String(sec).padStart(
      2,
      0
    )}`;
    time--;
  };
  let time = 10;
  tick();
  const interval = setInterval(tick, 1000);
  return interval;
};

const display_movement = function (movements, movementsDates) {
  list.innerHTML = '';
  let now = new Date();
  movements.forEach(function (mov, i) {
    let movtime = new Date(movementsDates[i]);
    const type = mov > 0 ? 'deposit' : 'withdraw';
    const html = `
      <div class="movement">
        <div class="movement-comb">
          <p class="${type}">${i + 1} ${type}</p>
          <p class="history">${
            now.getTime() - movtime.getTime() < 86400000
              ? 'TODAY'
              : `${movtime.getDate()}/${movtime.getMonth()}/${movtime.getFullYear()}`
          }</p>
        </div>
        <p class="amount-money">${mov} LE</p>
      </div>
    `;
    list.insertAdjacentHTML('afterbegin', html);
  });
};
const display_data = function (account) {
  let in_sum = 0;
  let out_sum = 0;
  let interest_sum = 0;
  let sum = 0;
  account.movements.forEach(function (mov) {
    mov > 0 ? (in_sum += mov) : (out_sum += mov);
    sum += mov;
  });
  interest_sum = (sum * account.interestRate) / 100;
  IN.textContent = `${in_sum} LE`;
  OUT.textContent = `${out_sum} LE`;
  total_amount.textContent = `${sum} LE`;
  interest.textContent = `${interest_sum} LE`;
  selected_in_sum = in_sum;
  selected_out_sum = out_sum;
  selected_sum = sum;
  selected_interest_sum = interest_sum;
};

const date = function () {
  const now = new Date();
  his.textContent = `As of ${now.getDate()}/${
    now.getMonth() + 1
  }/${now.getFullYear()}, ${String(now.getHours()).padStart(2, 0)}:${String(
    now.getMinutes()
  ).padStart(2, 0)}`;
};

const Login = function () {
  for (let account of accounts) {
    if (user.value == account.user) {
      if (pin.value == account.pin) {
        selected_account = account;
        if (container.classList.contains('hidden'))
          container.classList.remove('hidden');
        account_name.textContent = `Good Evening, ${account.owner}`;
        date();
        display_movement(account.movements, account.movementsDates);
        display_data(account);
        refresh();
        if (interval) clearInterval(interval);
        interval = log_out_timer();
      }
    }
  }
};

const Transfer_Money = function () {
  let value1 = transfer_input_transfer.value;
  let value2 = transfer_input_amount.valueAsNumber;
  if (value2 > 0) {
    for (let account of accounts) {
      if (
        value1 == account.user &&
        selected_sum >= value2 &&
        selected_account.user != value1
      ) {
        account.movements.push(value2);
        selected_out_sum -= value2;
        value2 *= -1;
        selected_sum += value2;
        selected_interest_sum =
          (selected_sum * selected_account.interestRate) / 100;
        selected_account.movements.push(value2);
        let now = new Date();
        selected_account.movementsDates.push(now.toISOString());

        OUT.textContent = `${selected_out_sum} LE`;
        total_amount.textContent = `${selected_sum} LE`;
        interest.textContent = `${selected_interest_sum} LE`;
        const html = `
          <div class="movement">
            <div class="movement-comb">
              <p class="withdraw">${selected_account.movements.length} withdraw</p>
              <p class="history">TODAY</p>
            </div>
            <p class="amount-money">${value2} LE</p>
          </div>
        `;
        list.insertAdjacentHTML('afterbegin', html);
        break;
      }
    }
  }
  refresh();
};

// loan_input_amount;
const Request_Loan = function () {
  let value = loan_input_amount.valueAsNumber;
  if (value > 0) {
    selected_in_sum += value;
    selected_sum += value;
    selected_interest_sum =
      (selected_sum * selected_account.interestRate) / 100;
    selected_account.movements.push(value);
    IN.textContent = `${selected_in_sum} LE`;
    total_amount.textContent = `${selected_sum} LE`;
    interest.textContent = `${selected_interest_sum} LE`;
    const html = `
      <div class="movement">
        <div class="movement-comb">
          <p class="deposit">${selected_account.movements.length} deposit</p>
          <p class="history">today</p>
        </div>
        <p class="amount-money">${value} LE</p>
      </div>
    `;
    list.insertAdjacentHTML('afterbegin', html);
  }
  refresh();
};

// cancel_input_user
// cancel_input_pin
const Close_Account = function () {
  if (selected_account.user == cancel_input_user.value) {
    if (selected_account.pin == cancel_input_pin.value) {
      if (!container.classList.contains('hidden'))
        container.classList.add('hidden');
      account_name.textContent = `Log in to get started`;
    }
  }

  refresh();
};

let toggle_click = 1; // not sorted
const Sorting = function () {
  const moves = [...selected_account.movements];
  moves.sort((a, b) => a - b);
  if (toggle_click) {
    toggle_click = 0;
    list.innerHTML = '';
    moves.forEach(function (mov, i) {
      const type = mov > 0 ? 'deposit' : 'withdraw';
      const html = `
          <div class="movement">
            <div class="movement-comb">
              <p class="${type}">${i + 1} ${type}</p>
              <p class="history">today</p>
            </div>
            <p class="amount-money">${mov} LE</p>
          </div>
        `;
      list.insertAdjacentHTML('afterbegin', html);
    });
  } else {
    toggle_click = 1;
    list.innerHTML = '';
    selected_account.movements.forEach(function (mov, i) {
      const type = mov > 0 ? 'deposit' : 'withdraw';
      const html = `
        <div class="movement">
          <div class="movement-comb">
            <p class="${type}">${i + 1} ${type}</p>
            <p class="history">today</p>
          </div>
          <p class="amount-money">${mov} LE</p>
        </div>
      `;
      list.insertAdjacentHTML('afterbegin', html);
    });
  }
};

done.addEventListener('click', Login);
transfer_next.addEventListener('click', Transfer_Money);
loan_next.addEventListener('click', Request_Loan);
cancel_next.addEventListener('click', Close_Account);
sort.addEventListener('click', Sorting);
pin.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    Login();
  }
});
transfer_input_amount.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    Transfer_Money();
  }
});
loan_input_amount.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    Request_Loan();
  }
});
cancel_input_pin.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    Close_Account();
  }
});
