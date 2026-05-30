# To-Do List CLI

A simple command line to-do list application built with Node.js using the `commander` package and the `fs` module with sync functions.

## Features

- Add a new to-do entry
- List all entries
- List entries by status
- Edit entry title by id
- Edit entry status by id
- Delete an entry by id
- Each entry has an incremental id
- Each new entry has a default status of `to-do`

---

## Technologies Used

- Node.js
- Commander
- FS module
- JSON file storage


## Installation

1. Clone the repository

```bash
git clone https://github.com/AbdullahSalah29/Lab-1.git
```

2. Open the project folder

```bash
cd Lab-1
```

3. Initialize npm

```bash
npm init -y
```

4. Install the required package

```bash
npm install commander
```


## Run the Project

Use the following format to run commands:

```bash
node index.js <command>
```

---

## Available Commands

### 1. Add a New Entry

Add a new to-do entry with a required title.

```bash
node index.js add -t "Study Node"
```

or

```bash
node index.js add --title "Study Node"
```

---

### 2. List All Entries

Show all saved entries.

```bash
node index.js list
```

---

### 3. List Entries by Status

Show entries that match a specific status.

```bash
node index.js list -s "to-do"
```

or

```bash
node index.js list --status "to-do"
```

```bash
node index.js list -s "in progress"
```

```bash
node index.js list -s "done"
```

---

### 4. Edit Entry Title by Id

Edit only the title of an existing entry.

```bash
node index.js edit -i 1 -t "Learn Node.js"
```

or

```bash
node index.js edit --id 1 --title "Learn Node.js"
```

---

### 5. Edit Entry Status by Id

Edit only the status of an existing entry.

```bash
node index.js edit -i 1 -s "done"
```

or

```bash
node index.js edit --id 1 --status "done"
```

```bash
node index.js edit -i 1 -s "to-do"
```

```bash
node index.js edit -i 1 -s "in progress"
```

---

### 6. Edit Title and Status Together

Edit both title and status in the same command.

```bash
node index.js edit -i 1 -t "Finish lab" -s "done"
```

or

```bash
node index.js edit --id 1 --title "Finish lab" --status "done"
```

---

### 7. Delete an Entry by Id

Delete a specific entry using its id.

```bash
node index.js delete 1
```

---

## Allowed Status Values

The allowed values for entry status are:

- `to-do`
- `in progress`
- `done`

---

## Example Entry Format

Each to-do entry is stored in `todos.json` in this format:

```json
{
  "id": 1,
  "title": "Study Node",
  "status": "to-do"
}
```




