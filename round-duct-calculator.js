'use strict';

function roundDuctResults(flow, maxVelocity, diameter) {
  const minimumDiameter = Math.sqrt((flow / maxVelocity) * 576 / Math.PI);
  const existingVelocity = diameter === null ? null : flow * 576 / (Math.PI * diameter ** 2);
  return { minimumDiameter, existingVelocity };
}

const form = document.getElementById('public-duct-form');
const result = document.getElementById('public-duct-result');
const display = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
const formatValue = value => value < .005 ? value.toExponential(2) : display.format(value);

function updateRoundDuctResult() {
  const { flow, velocity, diameter } = form.elements;
  const airflow = flow.valueAsNumber;
  const target = velocity.valueAsNumber;
  const existing = diameter.value === '' ? null : diameter.valueAsNumber;
  if (!form.checkValidity()) {
    result.textContent = 'Enter positive numbers for airflow and maximum velocity. Leave diameter blank to size a new duct.';
    return;
  }
  const { minimumDiameter, existingVelocity } = roundDuctResults(airflow, target, existing);
  if (!Number.isFinite(minimumDiameter) || minimumDiameter <= 0 ||
      (existingVelocity !== null && (!Number.isFinite(existingVelocity) || existingVelocity <= 0))) {
    result.textContent = 'Enter smaller values to calculate a usable result.';
    return;
  }
  const parts = ['Minimum inside diameter: ' + formatValue(minimumDiameter) + ' in'];
  if (existingVelocity !== null) {
    const status = existingVelocity > target ? 'above the entered velocity limit' : 'within the entered velocity limit';
    parts.push('Existing duct: ' + formatValue(existingVelocity) + ' FPM (' + status + ')');
  }
  result.textContent = parts.join(' · ');
}

form.addEventListener('submit', event => {
  event.preventDefault();
  updateRoundDuctResult();
});
updateRoundDuctResult();
