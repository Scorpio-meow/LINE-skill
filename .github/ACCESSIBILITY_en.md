# Accessibility Statement

[繁體中文](/.github/ACCESSIBILITY.md) | **English** | [日本語](/.github/ACCESSIBILITY_ja.md) | [ไทย](/.github/ACCESSIBILITY_th.md) | [Bahasa Indonesia](/.github/ACCESSIBILITY_id.md) | [한국어](/.github/ACCESSIBILITY_ko.md)

We want developers who use screen readers, screen magnification, keyboard or voice input, or who work in different languages, to be able to use this skill and contribute to it.

## Scope

This project has no web pages or graphical interface. It consists of:

- Markdown docs: the README and installation guide in six languages, `SKILL.md`, `references/`
- Three command-line Python scripts
- Eval material used for development

The AI tool and terminal you use also affect how accessible it is.

## What is supported

- The scripts output plain text and don't rely on color, cursor control or animation; everything can be done with a keyboard.
- The scripts set standard output to UTF-8, which reduces garbled Chinese, Japanese, Thai and Korean text in the Windows console.
- The docs are divided into sections with Markdown headings, so you can jump to the part you need with a screen reader's heading navigation.
- When helping you build a LINE bot, the skill reminds you to write `altText` for Flex Messages and other messages: it appears in notifications, the chat list and quote previews.

## Supported environments

- macOS, Linux, Windows (PowerShell, Windows Terminal), with Python 3.8 or later.
- A terminal that can display UTF-8.
- The docs can be read on the GitHub website, in a Markdown viewer or in a plain text editor.

## Known limitations

- The "Skill folders by tool" table in the [installation guide](/INSTALL_en.md) has 5 columns and 12 rows, which is hard to read with a screen reader or on a narrow screen.
- The README's "Project structure" section draws the directory tree with box-drawing characters (`├──`, `└──`), which a screen reader may read out one by one.
- `SKILL.md`, `references/`, and the scripts' messages and `-h` help are in English only.
- Docs in other languages are translations; where they differ, the [Traditional Chinese version](/README.md) prevails.
- The interfaces of Claude, ChatGPT, Codex and other tools come from their vendors and are outside this project's control.
- We haven't yet tested systematically with a screen reader.

## Reporting barriers

[Open an "Accessibility barrier" issue](https://github.com/Scorpio-meow/LINE-skill/issues/new?template=accessibility.yml) describing where you ran into it, the assistive technology and environment you use, and what difficulty you had. If you'd rather not post publicly, you can email yao921024@gmail.com. One person maintains this project, so there is no fixed response time, but every report is read.

Suggestions for other accessibility reminders the skill should give when building LINE bots are welcome too.

Last updated: 2026-12-26
