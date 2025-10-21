/**
 * Allows for the assignment of a nested property by string 
 * 
 * assign({}, "foo.bar.foobar", "Value");
 * 
 * @param Object obj 
 * @param String prop 
 * @param String value 
 */
export default function assign(obj, prop, value) {
  if (typeof prop === 'string')
    prop = prop.split('.');

  if (prop.length > 1) {
    var e = prop.shift();
    assign(obj[e] =
              Object.prototype.toString.call(obj[e]) === '[object Object]'
              ? obj[e]
              : {},
            prop,
            value);
  } else
    obj[prop[0]] = value;
}