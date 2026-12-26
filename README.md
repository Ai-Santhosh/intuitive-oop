# Intuitive OOP

Live site: https://ai-santhosh.github.io/intuitive-oop/

Object-oriented programming in Python, taught inside five apps students already use. Each lesson is a working copy of the app on its own device, with the Python beside it. Use the app, and the lines that would run light up one at a time.

## Run it

It is a plain website with no install and no build step. It does need a small local server, because browsers block data files on pages opened by double-clicking.

```bash
cd Intuitive_OOP
```

```bash
python3 -m http.server 4205
```

Then open http://localhost:4205

The lessons work offline, with two exceptions. The Run buttons load Python from the internet the first time (about 10 MB, then the browser keeps it). The film pictures load from YouTube, and without them you see title cards.

## Lessons

| App | Lesson | What students do |
| --- | --- | --- |
| Instagram | Class and objects | Scroll a feed, turn every post into the same blueprint, then make a new post |
| Instagram | Attributes | Tap any part of a post to read it, change its value and see the phone change, add a new attribute |
| Instagram | Methods | Like, comment, save and share, and watch the lines of each method run |
| Amazon | Constructor | Add to cart and see `__init__` fill in a new object, forget a price and read the error |
| Netflix | Inheritance | Use a TV remote. All five types, with a family tree that shows where Python finds each method |
| Uber | Polymorphism | Pick a place in Chennai. One line asks every ride for its fare. Add a new class without touching the loop |
| Axis Bank | Encapsulation | Check a balance, send money, then try to reach the private balance from outside |
| Axis Bank | Abstraction | Pay a bill four ways, then lift the lid to see the hidden steps |
| None | Practice | Build a class from a form, then eight tasks that Python checks |

Every lesson has a code editor that runs real Python, with a slider that steps through memory line by line, and a short quiz.

Blue always means a class. Orange always means an object.

## What is real

- Code typed in an editor runs in real Python 3.13 in the browser (Pyodide). It is not sent anywhere.
- The error messages in the lessons are Python's own words.
- The Chennai roads, distances and routes come from OpenStreetMap.

## What is not

- The app screens are teaching copies. How these companies write their apps inside is not public.
- Accounts, captions, likes, prices, fares, bank details, series and games are made up. Nobody shown in a photo wrote or approved a post.
- The bank screens use a made-up PIN, 2580. Do not type a real PIN.

## Files

| Place | What it holds |
| --- | --- |
| `js/ui.js` | The page switcher and shared helpers |
| `js/python.js` | Code colours, class and object cards, the line-by-line stepper, the editor |
| `js/device.js` | The phone and TV frames |
| `js/class.js` to `js/bank.js` | One file for each lesson, and `insta.js` for the shared Instagram phone |
| `js/practice.js` | The class builder and the eight tasks, with the checks |
| `data/` | Posts, products and films |

The logos are trademarks, and many photo licences ask you to keep the author's name, so keep `credits.html`.
