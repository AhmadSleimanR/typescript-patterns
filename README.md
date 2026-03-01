# GoF Design Patterns

This repository presents the twenty-three design patterns described in the "Gang of Four" (GoF) reference book. These patterns represent various responses to known problems in object-oriented programming. The following list is not exhaustive and is the result of practical experience.

## Creational Patterns

These patterns provide mechanisms for object creation, increasing flexibility and reuse of existing code.

- **Abstract Factory**: Aims to create objects grouped into families without needing to know the concrete classes intended for the creation of these objects.
- **Builder**: Allows separating the construction of complex objects from their implementation so that a client can create these complex objects with different implementations.
- **Factory Method**: Aims to present an abstract method for creating an object, deferring the actual creation to concrete subclasses.
- **Prototype**: Allows creating new objects by duplicating existing objects (called prototypes) that have cloning capabilities.
- **Singleton**: Ensures that a concrete class has only one instance and provides a unique method to return it.

## Structural Patterns

These patterns explain how to assemble objects and classes into larger structures while keeping these structures flexible and efficient.

- **Adapter**: Aims to convert the interface of an existing class into the interface expected by existing clients so that they can work together.
- **Bridge**: Aims to separate the conceptual aspects of a class hierarchy from its implementation.
- **Composite**: Provides a framework for designing object composition with variable depth, basing the design on a tree structure.
- **Decorator**: Allows dynamically adding supplementary functionalities to an object.
- **Facade**: Aims to regroup the interfaces of a set of objects into a unified interface that is easier to use.
- **Flyweight**: Facilitates the sharing of a significant set of objects with very fine granularity.
- **Proxy**: Builds an object that substitutes for another object and controls access to it.

## Behavioral Patterns

These patterns are concerned with algorithms and the assignment of responsibilities between objects.

- **Chain of Responsibility**: Creates a chain of objects such that if one object in the chain cannot answer a request, it can transmit it to its successors until one of them responds.
- **Command**: Aims to transform a request into an object, facilitating operations such as cancellation, query updates, and tracking.
- **Interpreter**: Provides a framework for representing the grammar of a language using objects in order to evaluate expressions written in this language by interpreting them.
- **Iterator**: Provides sequential access to a collection of objects without clients needing to worry about the implementation of the collection.
- **Mediator**: Builds an object whose purpose is the management and control of interactions within a set of objects without these elements knowing each other directly.
- **Memento**: Safeguards and restores the state of an object.
- **Observer**: Builds a dependency between a subject and its observers such that every modification of the subject is notified to the observers so they can update their state.
- **State**: Allows an object to adapt its behavior based on its internal state.
- **Strategy**: Adapts the behavior and algorithms of an object based on a specific need without burdening interactions with the clients of this object.
- **Template Method**: Allows deferring certain steps of an operation to subclasses, where these steps are described.
- **Visitor**: Builds an operation to be performed on the elements of a set of objects. It is possible to add new operations without modifying the classes of these objects.
