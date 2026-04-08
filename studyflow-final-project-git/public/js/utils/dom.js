export function $(selector, parent = document) {
  return parent.querySelector(selector);
}

export function createElement(tag, className = '', html = '') {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (html) {
    element.innerHTML = html;
  }

  return element;
}

export function clearElement(element) {
  while (element.firstChild) {
    element.removeChild(element.firstChild);
  }
}

export function fragment(elements) {
  const chunk = document.createDocumentFragment();
  elements.forEach((element) => chunk.appendChild(element));
  return chunk;
}
