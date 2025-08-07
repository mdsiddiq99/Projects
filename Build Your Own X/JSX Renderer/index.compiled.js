/** @jsx h */

function h(nodeName, attributes = {}, ...args) {
  let children = args.length ? [].concat(...args) : [];
  return {
    nodeName,
    children,
    attributes
  };
}
function render(vnode) {
  // Check if string type
  if (vnode.split) {
    return document.createTextNode(vnode);
  }

  // Create a dom node
  let node = document.createElement(vnode.nodeName);
  // Copy all attributes
  Object.keys(vnode.attributes || {}).forEach(att => {
    node.setAttribute(att, vnode.attributes[att]);
  });

  // Add children to node
  (vnode.children || []).forEach(child => {
    node.appendChild(render(child));
  });
  return node;
}
console.log("Welcome to JSX Renderer");
const ITEMS = "apple bat cat".split(" ");
const list = items => items.map(item => h("li", null, item));
let vdom = h("div", {
  id: "sample"
}, "Hello!", h("p", null, "Sample JSX Renderer"), h("ul", null, list(ITEMS)));
// let vdom = h(
//   "div",
//   { id: "sample" },
//   "Hello!",
//   h("p", null, "Sample JSX Renderer"),
//   h("ul", null, list(ITEMS)),
// );

function executeFn() {
  let dom = render(vdom);
  document.body.appendChild(dom);
  let json = JSON.stringify(vdom, null, "   ");
  document.body.appendChild(render(h("pre", null, json)));
}
window.addEventListener("load", executeFn);
