# merry-xmas-card

Built with Astro 🚀

Designed to be shared with different people using a query string that encodes their name. Head to `/generate/{Someone's name}` or `/generate/{Someone's name}/from/{Sender's name}` to receive a link that you can then visit for a personalised Christmas Card.

Includes a pseudorandom Christmas image (selected from a list of 10) based on the recipient, sender, and the year to provide variety and increase reusability.

## Environment variables

Example env file:

```
PUBLIC_CARD_FROM=Stephen # What name the card should be from. This can be overridden on a per-card basis but the default exists for brevity.
```
