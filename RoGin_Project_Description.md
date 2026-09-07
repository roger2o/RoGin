Project Description Document

Version 1.0 --- April 2026

# 1. Overview

RoGin is a mobile-first web application for home gin makers who use the
advanced infusion method --- where each botanical is infused separately
in vodka, then blended to create a custom gin recipe. The app is
designed primarily for a single user (the creator) with the architecture
allowing future multi-user support.

The app centres on three core workflows: building recipes driven by
available Juniper infusion quantity, logging batches with tasting notes,
and receiving AI-guided recipe suggestions from an LLM acting as an
experienced gin distiller.

# 2. Core Features

## 2.1 Recipe Builder

- User enters the amount of Juniper infusion available (in ml) --- this
  drives the entire recipe.

- User chooses a starting point:

<!-- -->

- a\) From a previous batch --- select a saved recipe/batch, ratios
  auto-applied to the Juniper amount, all amounts displayed in ml.

- b\) New recipe wizard --- an LLM-powered gin distiller asks
  intelligent, contextual questions about desired flavour profile, then
  generates a concrete starting recipe in ml.

<!-- -->

- Build-as-you-go: all amounts are adjustable in real-time as the user
  tastes and tweaks during the mixing session.

- Recipes can be saved with a name for future reuse.

- All measurements are in ml. Ratios are stored internally but always
  presented as concrete ml amounts.

- All botanical amounts are rounded to the nearest 5ml in the UI.
  Precise measurement below 5ml is impractical --- amounts should snap
  to 0, 5, 10, 15, etc.

## 2.2 LLM Recipe Guidance (New Recipe Wizard)

- Powered by the Claude API, acting as an experienced gin distiller.

- Asks intelligent, open-ended questions --- not a fixed menu. Questions
  may cover: flavour profile (juniper-forward, sweet, fresh, spicy,
  chocolatey), occasion, season, what worked/didn\'t in previous
  batches, desire to experiment with new botanicals.

- Generates a starting recipe with ratios translated into concrete ml
  amounts based on the user\'s Juniper quantity.

- Can suggest new botanicals the user hasn\'t tried, with Hebrew names
  (שמות בעברית) since the user shops in Israel.

- Suggestions are contextual and creative --- the LLM should draw on
  distilling knowledge, not just recombine existing ingredients.

- The wizard must review tasting notes from the batch log before making
  suggestions. Previous comments (e.g. \"too much cinnamon\",
  \"ginnier\", \"too many flavours\") should directly influence recipe
  recommendations --- avoiding past issues and building on what worked
  well.

## 2.3 Batch Log

- Records each gin-making session: date, recipe name, final amounts of
  each botanical (ml), total volume.

- Free-text tasting notes field --- no star ratings. The user makes
  consistently good gin; notes capture what made each batch distinctive.

- Seeded with historical data from the user\'s spreadsheet: 8 logged
  batches (July 2022 -- Sept 2025) plus 2 named recipes (\"My Mix\" and
  \"My Other Mix\") from the Advanced worksheet.

- Batch history is browsable and searchable.

## 2.4 Beginner Section

- Standalone reference page with the single-jar vodka infusion method
  from the spreadsheet\'s Beginners worksheet.

- Not connected to the batch log --- serves as a gateway for friends or
  newcomers.

- Includes ingredient list with English and Hebrew names.

- Includes a few recipe variations or a tutorial explaining how changing
  one ingredient alters the flavour (e.g. \"more cardamom for warmth\",
  \"swap rosemary for thyme for earthier notes\").

- Educational in tone --- helps someone go from zero to their first
  batch of bathtub gin.

# 3. Botanicals

The following botanicals are used in the advanced method:

  -----------------------------------------------------------------------
  Botanical (English)     Hebrew                  Notes
  ----------------------- ----------------------- -----------------------
  Juniper + Persian Lemon ערער + לימון פרסי       Always infused
                                                  together. Drives the
                                                  recipe.

  Anise                   אניס                    Star anise pods

  Ceylon Cinnamon         קינמון צילוני           Preferred over regular
                                                  cinnamon

  Coriander Seeds         כוסברה                  

  Cardamom                הל                      Pods

  All Spice               פלפל אנגלי              

  Black Pepper            פלפל שחור               

  Vanilla                 וניל                    Slice lengthwise before
                                                  infusing. Adds
                                                  sweetness.

  Coffee Beans            פולי קפה                Costa Rica origin

  Cacao Beans             פולי קקאו               

  Mashiya (Nutmeg Bark)   משיה (קליפת מוסקט)      
  -----------------------------------------------------------------------

The LLM may suggest additional botanicals beyond this list. All
suggestions must include the Hebrew name and be available in Israel.

# 4. Historical Data (Seed Data)

The following batch data from the user\'s spreadsheet will be seeded
into the database on first run:

  -----------------------------------------------------------------------------------------------------------------
  Botanical   22-Jul-22     31-Mar-23   14-Jul-23   28-Jun-24   06-Aug-24   30-Apr-25   24-Jun-25   26-Sep-25   
  ----------- ------------- ----------- ----------- ----------- ----------- ----------- ----------- ----------- ---
  Juniper +   370           370         1000        500         600         900         1650        2200        
  Lemon                                                                                                         

  Anise       75            75          225         100         100         150         250         150         

  Cinnamon                                                                                          0           

  Ceylon      150           130         250         150         100         130         130         0           
  Cinnamon                                                                                                      

  Coriander   75            75          225         100         100         150         150         150         
  Seeds                                                                                                         

  Cardamom    75            75          225         100         100         110         110         0           

  All Spice   75            75          225         100         100         150         150         150         

  Black                                                                                 100         0           
  Pepper                                                                                                        

  Vanilla     150           90          270         300         150         Paste\...   250         200         

  Coffee                                                        100                     50          0           
  Beans                                                                                                         

  Cacao Beans 40            40          100         50          100         100                     0           

  Mashiya                                                                               170         300         

  TOTAL (ml)  1010          930         2520        1400        1450        1690        3010        3150        

  Notes       Fantastic!!               Too much                                        Too many    Ginnier     
                                        cinnamon                                        flavours                

                                                                                                                
  -----------------------------------------------------------------------------------------------------------------

Additionally, two named recipes from the Advanced worksheet:

  -----------------------------------------------------------------------
  Botanical               My Mix (ml/1000)        My Other Mix (ml/1000)
  ----------------------- ----------------------- -----------------------
  Juniper + Lemon         370                     550

  Anise                   75                      85

  Ceylon Cinnamon         150                     45

  Coriander Seeds         70                      50

  Cardamom                75                      50

  All Spice               70                      50

  Black Pepper                                    35

  Vanilla                 150                     85

  Coffee Beans                                    20

  Cacao Beans             40                      

  Mashiya                                         30
  -----------------------------------------------------------------------

# 5. Tech Stack

  -----------------------------------------------------------------------
  Layer                               Technology
  ----------------------------------- -----------------------------------
  Framework                           Next.js 14 + React 18 + TypeScript

  Styling                             Tailwind CSS (mobile-first)

  ORM                                 Prisma

  Database                            SQLite (dev & prod initially)

  AI                                  Claude API (Anthropic SDK)

  Auth                                None initially (NextAuth + Google
                                      OAuth when needed)

  Hosting                             Netlify
  -----------------------------------------------------------------------

# 6. User Flow

## 6.1 Recipe Builder Flow

1\. User enters Juniper infusion amount (ml).

2\. User chooses starting point:

a\) Select a previous batch or saved recipe → ratios applied, amounts
shown in ml.

b\) New Recipe Wizard → LLM asks contextual questions, generates a
recipe in ml.

3\. Recipe displayed with all botanical amounts in ml, editable in
real-time.

4\. User adjusts amounts as they taste during the mixing session.

5\. User saves the final recipe to the batch log with a date and tasting
notes.

## 6.2 Batch Log Flow

1\. User views chronological list of all batches.

2\. Can tap into any batch to see full recipe details and tasting notes.

3\. Can select any batch as a starting point for a new recipe.

## 6.3 Beginner Flow

1\. User navigates to the Beginner section from the main menu.

2\. Reads the step-by-step guide for single-jar gin infusion.

3\. Can browse variations and learn how ingredient changes affect
flavour.

# 7. Architecture & Design Notes

- Mobile-first responsive design --- the primary use case is in the
  kitchen during a mixing session.

- Recipes are stored as ratios (proportion relative to Juniper = 1.0) in
  the database. The UI always displays concrete ml amounts calculated
  from the user\'s Juniper quantity.

- The LLM gin distiller is implemented as a chat-style API route. The
  system prompt establishes the distiller persona, knowledge of
  available botanicals, awareness of the Israel market, and Hebrew
  naming.

- No authentication initially. A single default user is assumed. The
  database schema includes a user_id field on relevant tables to support
  future multi-user auth.

- Seed data script imports historical batches and recipes from the
  spreadsheet on first run.

- The Beginner section is static content rendered from stored data, not
  tied to the recipe builder or batch log.

- All botanical amounts displayed in the UI are rounded to the nearest
  5ml. Internal ratios maintain full precision; rounding is applied only
  at the display/output layer.

- The LLM wizard receives batch log tasting notes as context before
  generating recipe suggestions, enabling it to learn from the user\'s
  history and avoid repeating past issues.

## 7.1 UI & Colour Scheme

The RoGin app adopts the light colour scheme from the TDAI cocktail app
to maintain visual consistency across the user\'s projects.

### Colour Palette

- Primary Background: #EFE6D8 (warm beige/tan)

- Secondary Background / Cards: #FBF7F1 (light cream/off-white)

- Input Background: #FFFFFF (pure white)

- Navigation Background: rgba(239, 230, 216, 0.95) (translucent warm
  beige)

- Highlight Background: #F0EBE3 (light warm gray/beige)

- Primary Text: #2D2D2D (very dark gray)

- Accent Colour: #8C1D2C (deep burgundy/maroon)

- Accent Muted: #A94450 (lighter burgundy/mauve)

- Border: #E0D9D0 (light warm gray/taupe)

- Border Light: #D5CEC4 (slightly darker warm gray)

- Chip Background: rgba(0, 0, 0, 0.03) (subtle dark overlay)

- Chip Selected: rgba(140, 29, 44, 0.08) background with burgundy shadow

- Input Focus Ring: 0 0 0 2px rgba(140, 29, 44, 0.15) (burgundy focus)

- Button Hover: white text with burgundy glow shadow

- Card Hover Shadow: 0 2px 8px rgba(0, 0, 0, 0.08)

### Design Principles

- Warm, earthy palette --- beige backgrounds, dark gray text, burgundy
  accents.

- No neon effects or dark-mode glows --- clean, subtle shadows only.

- Mobile-first layout with generous tap targets and readable font sizes.

- Consistent with the TDAI light theme so the user has a familiar visual
  experience.

# 8. Future Enhancements (Not in Scope)

- Authentication (NextAuth + Google OAuth) for multi-user support.

- Botanical inventory tracking (what\'s on hand vs. needs purchasing).

- Batch comparison view (side-by-side differences between batches).

- Insights & charts (recipe evolution over time, favourite ratios).

- Export/share recipes.

# 9. Parallel Build Strategy

The application can be built efficiently using multiple parallel agents,
each responsible for an independent workstream. Dependencies between
workstreams are minimised by agreeing on the database schema and API
contracts upfront.

## 9.1 Agent Allocation

  ------------------------------------------------------------------------
  Agent             Scope              Dependencies      Estimated Effort
  ----------------- ------------------ ----------------- -----------------
  Agent 1:          Project            None --- runs     Must complete
  Foundation        scaffolding,       first             before Agents
                    Prisma schema,                       2--5
                    database seed                        
                    script, shared                       
                    types/interfaces                     

  Agent 2: Recipe   Recipe builder     Agent 1 (schema + Parallel with 3,
  Builder UI        page, Juniper      types)            4, 5
                    input, botanical                     
                    amount                               
                    sliders/inputs,                      
                    real-time ml                         
                    calculation, save                    
                    recipe flow                          

  Agent 3: Batch    Batch log page,    Agent 1 (schema + Parallel with 2,
  Log               batch detail view, seed data)        4, 5
                    list/search                          
                    batches, select                      
                    batch as recipe                      
                    starting point                       

  Agent 4: LLM      Claude API         Agent 1 (schema + Parallel with 2,
  Wizard            integration, gin   types)            3, 5
                    distiller system                     
                    prompt,                              
                    questionnaire chat                   
                    flow, recipe                         
                    generation                           
                    endpoint                             

  Agent 5: Beginner Static beginner    Agent 1 (project  Parallel with 2,
  Section           guide page,        scaffold)         3, 4
                    ingredient                           
                    variations,                          
                    flavour tutorial                     
                    content                              

  Agent 6:          Wire wizard output Agents 2, 3, 4, 5 Runs last
  Integration & QA  into recipe                          
                    builder,                             
                    end-to-end                           
                    testing, mobile                      
                    responsiveness,                      
                    security audit                       
  ------------------------------------------------------------------------

Build sequence: Agent 1 → Agents 2, 3, 4, 5 (in parallel) → Agent 6

# 10. Quality & Security QA Test Plan

## 10.1 Functional Testing

### Recipe Builder

- Entering Juniper amount correctly scales all other botanical amounts.

- Selecting a previous batch loads correct ratios and calculates ml
  amounts.

- All amounts update in real-time when Juniper amount is changed.

- Individual botanical amounts can be manually adjusted independently.

- Recipe can be saved with a name and persists in the database.

- Edge cases: zero Juniper amount, very large amounts (10,000+ ml),
  decimal values.

- Removing a botanical from a recipe (setting to 0 ml) works correctly.

- Adding a new botanical suggested by the LLM wizard integrates into the
  recipe.

- All displayed botanical amounts are multiples of 5ml (rounded to
  nearest 5).

- Rounding is consistent: 7ml → 5ml, 8ml → 10ml, 12ml → 10ml, 13ml →
  15ml.

### Batch Log

- All 10 seeded records (8 batches + 2 named recipes) display correctly.

- New batch can be saved from the recipe builder with date and tasting
  notes.

- Batch detail view shows all botanical amounts and notes.

- Selecting a batch as a starting point navigates to the recipe builder
  with correct ratios.

- Batch list is sorted chronologically (newest first).

- Tasting notes support free-text entry with reasonable length.

- Seeded data matches the original spreadsheet values exactly.

### LLM Recipe Wizard

- Wizard initiates a conversational flow asking about flavour
  preferences.

- Questions are intelligent and contextual, not a fixed checklist.

- Generated recipe includes concrete ml amounts based on the entered
  Juniper quantity.

- New botanical suggestions include Hebrew names.

- Suggested botanicals are available in the Israeli market.

- Wizard handles graceful degradation if Claude API is unavailable or
  slow.

- Conversation history is maintained within a wizard session.

- Generated recipe can be loaded into the recipe builder for further
  adjustment.

- Wizard retrieves and considers tasting notes from the batch log before
  generating suggestions.

### Beginner Section

- All beginner recipe content displays correctly (English and Hebrew
  ingredient names).

- Step-by-step method is complete and matches the spreadsheet.

- Variations/tutorial section explains flavour impact of ingredient
  changes.

- Page is accessible from the main navigation.

- Content is read-only --- no interactive editing.

## 10.2 Mobile & Responsiveness Testing

- All pages render correctly on mobile viewports (375px, 390px, 414px
  widths).

- Recipe builder inputs are touch-friendly --- large enough tap targets.

- No horizontal scrolling on any page at mobile widths.

- Batch log table/list is readable on mobile without excessive
  scrolling.

- Navigation is accessible via hamburger menu or bottom nav on mobile.

- Font sizes are readable without zooming.

- Test on iOS Safari and Android Chrome (primary mobile browsers).

## 10.3 Security Testing

### Input Validation & Injection

- All numeric inputs (Juniper amount, botanical amounts) reject
  non-numeric input.

- Free-text fields (recipe names, tasting notes) are sanitised against
  XSS --- no script injection via stored text.

- API routes validate input types and ranges server-side (not just
  client-side).

- SQL injection: Prisma ORM parameterises all queries by default ---
  verify no raw SQL is used.

- Tasting notes and recipe names are length-limited to prevent abuse.

### API Security

- Claude API key is stored in environment variables, never exposed to
  the client.

- API routes that call Claude are rate-limited to prevent cost abuse.

- No sensitive data (API keys, database paths) is exposed in client-side
  bundles.

- API error responses do not leak internal details (stack traces, file
  paths).

- CORS headers are configured appropriately for production.

### Data Integrity

- Database schema enforces NOT NULL on required fields.

- Batch log entries cannot be accidentally deleted (confirm before
  delete, or soft delete).

- Concurrent saves do not corrupt data (relevant if future multi-user).

- Seed data import is idempotent --- running it twice does not duplicate
  records.

### Dependency & Build Security

- Run npm audit before deployment --- no known high/critical
  vulnerabilities in dependencies.

- Lockfile (package-lock.json) is committed and used for deterministic
  builds.

- No unnecessary dependencies --- keep the dependency tree minimal.

- Environment variables are documented in .env.example (without actual
  secrets).

## 10.4 Performance Testing

- Recipe builder responds to input changes within 100ms (perceived
  real-time).

- Batch log loads within 1 second with 50+ entries.

- LLM wizard responses return within a reasonable time (streaming
  preferred).

- SQLite database performs adequately for single-user workload.

- Page load times under 3 seconds on mobile 4G connection.

## 10.5 Accessibility Testing

- All form inputs have associated labels.

- Colour contrast meets WCAG AA standards.

- Pages are navigable by keyboard.

- Screen reader can interpret the recipe builder layout.
