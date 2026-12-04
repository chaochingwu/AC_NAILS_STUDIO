'use strict';

const dateField = document.querySelector('#availability-date');
const todayButton = document.querySelector('#availability-today');
const result = document.querySelector('#availability-result');
const unpublished = result.textContent;

const taipeiDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Taipei',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function todayInTaipei() {
  const parts = Object.fromEntries(taipeiDate.formatToParts(new Date()).map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function showStatus() {
  dateField.min = todayInTaipei();
  if (!dateField.value) {
    result.textContent = '請選擇要查詢的日期。';
  } else if (dateField.validity.rangeUnderflow) {
    result.textContent = '請選擇今天或之後的日期。';
  } else {
    result.textContent = window.acNailsFullyBookedDates?.includes(dateField.value)
      ? '這一天已滿約，可透過 LINE 詢問其他日期。'
      : unpublished;
  }
}

function selectToday() {
  dateField.value = todayInTaipei();
  showStatus();
}

dateField.addEventListener('change', showStatus);
todayButton.addEventListener('click', selectToday);
selectToday();
dateField.closest('.availability-field').hidden = false;
