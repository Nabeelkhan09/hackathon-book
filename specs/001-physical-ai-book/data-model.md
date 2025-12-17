# Data Model: Physical AI & Humanoid Robotics Book

**Feature**: 001-physical-ai-book | **Date**: 2025-01-08

## Entities

### Module
- **Definition**: A major section of the book containing related chapters, building conceptually toward advanced topics
- **Attributes**:
  - id (string): Unique identifier for the module (e.g., "module-1-foundations")
  - title (string): Display title of the module
  - description (string): Brief description of the module's content
  - chapters (array): List of chapter references in the module
  - order (integer): Sequential order of the module (1-4)

### Chapter
- **Definition**: A focused lesson unit with learning objectives, content, examples, exercises, and review
- **Attributes**:
  - id (string): Unique identifier for the chapter (e.g., "chap-01-introduction-to-physical-ai")
  - title (string): Display title of the chapter
  - module_id (string): Reference to the parent module
  - content (string): The main content of the chapter in Markdown format
  - objectives (array): List of learning objectives
  - exercises (array): List of exercise references
  - examples (array): List of example references
  - resources (array): List of additional resources
  - discussion_questions (array): List of discussion questions
  - order (integer): Sequential order of the chapter within the module (1-16)

### Exercise
- **Definition**: Practical hands-on activity that reinforces chapter concepts
- **Attributes**:
  - id (string): Unique identifier for the exercise
  - title (string): Display title of the exercise
  - chapter_id (string): Reference to the associated chapter
  - description (string): Detailed description of the exercise
  - instructions (string): Step-by-step instructions in Markdown format
  - solution (string): Solution or expected outcome (may be hidden initially)
  - difficulty (enum): "beginner", "intermediate", "advanced"

### Example
- **Definition**: Code, simulation, or case study that demonstrates a concept in practice
- **Attributes**:
  - id (string): Unique identifier for the example
  - title (string): Display title of the example
  - chapter_id (string): Reference to the associated chapter
  - content (string): The example content (code, description, etc.)
  - type (enum): "code", "simulation", "case-study", "diagram"
  - language (string): Programming language if applicable (e.g., "Python", "C++")

### Resource
- **Definition**: Additional materials (links, references, tools) for deeper exploration
- **Attributes**:
  - id (string): Unique identifier for the resource
  - title (string): Display title of the resource
  - url (string): Link to the resource
  - description (string): Brief description of the resource
  - type (enum): "link", "paper", "tool", "video", "dataset"
  - chapter_id (string): Reference to the associated chapter (optional)

### UserProgress
- **Definition**: Tracks a user's progress through the book
- **Attributes**:
  - user_id (string): Unique identifier for the user
  - chapter_id (string): Reference to the chapter
  - completed (boolean): Whether the chapter has been completed
  - timestamp (datetime): When the progress was last updated
  - notes (string): Optional user notes about the chapter

## Relationships

- Module [1] -> [0..*] Chapter (one module contains many chapters)
- Chapter [1] -> [0..*] Exercise (one chapter may have many exercises)
- Chapter [1] -> [0..*] Example (one chapter may have many examples)
- Chapter [1] -> [0..*] Resource (one chapter may link to many resources)
- UserProgress [0..*] -> [1] Chapter (many users may progress through one chapter)