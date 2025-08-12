const gridAnchor = document.querySelector('#js-anchor');
const gridBtn = document.querySelector('#create-grid-btn');
const rowIn = document.querySelector('#row-num-input');
const colIn = document.querySelector('#col-num-input');

let NUMBER_OF_ROWS = 4;
let NUMBER_OF_COLUMNS = 16;
let oriGridCreated = false;
gridBtn.addEventListener('click', () => {
  if (!oriGridCreated) {
    createOriginalGrid();
    oriGridCreated = true;
  }
  window.alert(`col: ${colIn.value} & row: ${rowIn.value} input`);
});

// Original to be 16x16
function createOriginalGrid() {
  const outerContainer = document.createElement('div');

  outerContainer.style.display = 'flex';
  outerContainer.style.flexDirection = 'column'
  //outerContainer.style.justifyContent = 'center';
  outerContainer.style.height = '80vh';
  outerContainer.style.width = '80%';
  // outerContainer.style.justifyContent = 'center';
  // outerContainer.style.alignItems = 'center';

  gridAnchor.append(outerContainer);

  for (let i = 0; i < NUMBER_OF_COLUMNS; i++) {
    // Create single flex div to have four children attached
    const rowDiv = document.createElement('div');
    addParentStyling(rowDiv);

    for (let j = 0; j < NUMBER_OF_ROWS; j++) {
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
}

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

}