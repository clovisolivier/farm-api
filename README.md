# Farm API (Next.js)

Simple REST API used for backend end-to-end testing with Playwright.

The domain model is intentionally simple:

Farm → Barn → Cow

Data is stored **in memory** and resets when the server restarts.

---

# Run the API

Install dependencies:

npm install

Start the server:

npm run dev

The API runs on:

http://localhost:3001

Health check:

GET /api/health

---

# Data Model

Farm

{
  "id": "string",
  "name": "string",
  "barns": [Barn]
}

Barn

{
  "id": "string",
  "name": "string",
  "cows": [Cow]
}

Cow

{
  "id": "string",
  "name": "string"
}

---

# API Endpoints

## Health

GET /api/health

Response

{
  "status": "ok"
}

---

## Create a Farm

POST /api/farms

Body

{
  "name": "Green Farm"
}

Response

201 Created

{
  "farm": {
    "id": "...",
    "name": "Green Farm",
    "barns": []
  }
}

---

## List Farms

GET /api/farms

Response

{
  "farms": [...]
}

---

## Create a Barn

POST /api/farms/{farmId}/barns

Body

{
  "name": "Barn A"
}

Response

{
  "barn": {
    "id": "...",
    "name": "Barn A",
    "cows": []
  }
}

---

## Add a Cow

POST /api/barns/{barnId}/cows

Body

{
  "name": "Bella"
}

Response

{
  "cow": {
    "id": "...",
    "name": "Bella"
  }
}

---

# Reset Test Data

Used by automated tests.

POST /api/test/reset

Response

{
  "ok": true
}

---

# Example Workflow

1. Create farm

POST /api/farms

2. Create barn

POST /api/farms/{farmId}/barns

3. Add cows

POST /api/barns/{barnId}/cows

---
## Testing the API with curl

The following examples assume the API runs on:

http://localhost:3001

---

### 1. Health check

```bash
    curl http://localhost:3001/api/health
```


Expected response:
```json
{
  "status": "ok"
}
```
### 2. Create a farm
```bash
curl -X POST http://localhost:3001/api/farms \
-H "Content-Type: application/json" \
-d '{"name":"Green Farm"}'
```
Expected response:
```json
{
  "farm": {
    "id": "farm-id",
    "name": "Green Farm",
    "barns": []
  }
}
```
### 3. Create a barn

Replace FARM_ID with the id returned previously.
```bash
curl -X POST http://localhost:3001/api/farms/FARM_ID/barns \
-H "Content-Type: application/json" \
-d '{"name":"Barn A"}'
```

Expected response:
```json
{
  "barn": {
    "id": "barn-id",
    "name": "Barn A",
    "cows": []
  }
}
```

### 4. Add a cow

Replace BARN_ID.
```bash
curl -X POST http://localhost:3001/api/barns/BARN_ID/cows \
-H "Content-Type: application/json" \
-d '{"name":"Bella"}'
```

Expected response:
```json
{
  "cow": {
    "id": "cow-id",
    "name": "Bella"
  }
}
``` 

### 5. List farms
```bash 
curl http://localhost:3001/api/farms
````


### 6. Reset test data
```bash 
curl http://localhost:3001/api/farms
````

---

# Purpose

This API exists only to support **backend E2E testing with Playwright**.

Typical test scenario:

create farm  
create barn  
add cows  
verify structure

