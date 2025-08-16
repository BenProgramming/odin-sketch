const gridAnchor = document.querySelector('#js-anchor');
const gridBtn = document.querySelector('#create-grid-btn');
const rowIn = document.querySelector('#row-num-input');
const colIn = document.querySelector('#col-num-input');

let num_of_rows;
let num_of_cols;

let cur_col_val;
let cur_row_val;

gridBtn.addEventListener('click', () => {
  if (validateInput(rowIn.value) && validateInput(colIn.value)) {
    num_of_rows = Number(rowIn.value);
    num_of_cols = Number(colIn.value);
    if (checkInputChange()) {
    createOriginalGrid();
    cur_col_val = num_of_cols;
    cur_row_val = num_of_rows;
    } else {
      improperInputAlert();
    }
  }
});

function checkInputChange() {
  if (!existingGrid) {
    return true;
  } else if (cur_col_val !== num_of_cols || cur_row_val !== num_of_rows) {
    return true;
  }
  return false;
}

// Input Number less than 100 and greater than 0
function validateInput(input) {
  const numTypeInput = Number(input);
  if (numTypeInput > 0 && numTypeInput <= 100 && typeof(numTypeInput) === 'number') {
    return true;
  }
  improperInputAlert();
  return false;
}

function improperInputAlert() {
  window.alert(`Please enter a non-zero or a different set of inputs for your grid`);
}

let existingGrid = false;
function createOriginalGrid() {
  if (existingGrid) {
    const gridToRemove = document.querySelector('#outer-container');
    gridToRemove.remove();
  }

  const outerContainer = document.createElement('div');

  outerContainer.style.display = 'flex';
  outerContainer.style.flexDirection = 'column'
  //outerContainer.style.justifyContent = 'center';
  outerContainer.style.height = '80vh';
  outerContainer.style.width = '80%';
  // outerContainer.style.justifyContent = 'center';
  // outerContainer.style.alignItems = 'center';

  gridAnchor.append(outerContainer);

  for (let i = 0; i < num_of_cols; i++) {
    // Create single flex div to have four children attached
    const rowDiv = document.createElement('div');
    addParentStyling(rowDiv);

    for (let j = 0; j < num_of_rows; j++) {
      // Create four children divs that follow the proper class properties
      //   to allow the trace effect
      const childDiv = document.createElement('div');
      childDiv.style.backgroundColor = 'red';
      childDiv.textContent = `${i} x ${j}`;
      addChildStyling(childDiv);
      rowDiv.appendChild(childDiv);
    }
    outerContainer.appendChild(rowDiv);
  }
  outerContainer.id = "outer-container";
  existingGrid = true;
}

// Styling below for additions
function assignFlexGrowOne(flexChildEle) {
  flexChildEle.style.flexBasis = '1';
}

function addParentStyling(parDiv) {
  parDiv.style.backgroundColor = 'blue';
  parDiv.style.display = 'flex';
  parDiv.style.flex = 1;
}

function addChildStyling(chldDiv) {
  chldDiv.style.flex = '1';
  chldDiv.style.border = '2px dashed red';
  chldDiv.style.boxSizing = 'border-box';
  chldDiv.style.backgroundColor = 'chartreuse'

  // Add hover effect in on and off manner
  chldDiv.addEventListener('mouseenter', () => {
    chldDiv.style.backgroundColor = 'black';
  })
}