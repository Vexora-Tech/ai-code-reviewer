export const languages = [
  {
    name: "JS",
    key: "javascript",
    file: "main.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    helloWorld: `console.log("Hello, World!");`,
    // Shown on first load (and when re-selecting JS) so the editor
    // opens on real, reviewable code instead of a one-liner.
    // Spot the bug before the AI does.
    sample: `// Shopping cart total calculator
const cart = [
  { name: "Keyboard", price: 2499, qty: 1 },
  { name: "Mouse", price: 1299, qty: 2 },
  { name: "USB-C Cable", price: 499, qty: 3 },
];

function calculateTotal(items, discountPercent = 0) {
  let total = 0;

  for (let i = 0; i <= items.length; i++) {
    total += items[i].price * items[i].qty;
  }

  const discount = total * (discountPercent / 100);
  return total - discount;
}

const finalAmount = calculateTotal(cart, 10);
console.log("Final amount: ₹" + finalAmount);`,
  },
  {
    name: "TS",
    key: "typescript",
    file: "main.ts",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    helloWorld: `console.log("Hello, World!");`,
  },
  {
    name: "Python",
    key: "python",
    file: "main.py",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    helloWorld: `print("Hello, World!")`,
  },
  {
    name: "Java",
    key: "java",
    file: "Main.java",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    helloWorld: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
  },
  {
    name: "C",
    key: "c",
    file: "main.c",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
    helloWorld: `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`,
  },
  {
    name: "C++",
    key: "cpp",
    file: "main.cpp",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
    helloWorld: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`,
  },
  {
    name: "C#",
    key: "csharp",
    file: "Program.cs",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
    helloWorld: `using System;

class Program {
    static void Main() {
        Console.WriteLine("Hello, World!");
    }
}`,
  },
  {
    name: "Go",
    key: "go",
    file: "main.go",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg",
    helloWorld: `package main

import "fmt"

func main() {
    fmt.Println("Hello, World!")
}`,
  },
  {
    name: "Rust",
    key: "rust",
    file: "main.rs",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-original.svg",
    helloWorld: `fn main() {
    println!("Hello, World!");
}`,
  },
  {
    name: "PHP",
    key: "php",
    file: "index.php",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
    helloWorld: `<?php
echo "Hello, World!";
`,
  },
  {
    name: "Ruby",
    key: "ruby",
    file: "main.rb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ruby/ruby-original.svg",
    helloWorld: `puts "Hello, World!"`,
  },
  {
    name: "Swift",
    key: "swift",
    file: "main.swift",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg",
    helloWorld: `print("Hello, World!")`,
  },
  {
    name: "Kotlin",
    key: "kotlin",
    file: "Main.kt",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
    helloWorld: `fun main() {
    println("Hello, World!")
}`,
  },
  {
    name: "Dart",
    key: "dart",
    file: "main.dart",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg",
    helloWorld: `void main() {
    print("Hello, World!");
}`,
  },
  {
    name: "R",
    key: "r",
    file: "main.R",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg",
    helloWorld: `cat("Hello, World!\\n")`,
  },
];
