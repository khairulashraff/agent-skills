# @ledgerly/pricing

The price of credits. The app's server and the billing service both read prices from here, so a customer is quoted and invoiced by the same rules.

```js
import { quote } from '@ledgerly/pricing';
quote(5000); // { credits: 5000, subtotal: 52000, tax: 5200, total: 57200, currency: 'JPY' }
```
