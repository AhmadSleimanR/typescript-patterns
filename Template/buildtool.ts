export {};

abstract class BuildPipeline {
  build() {
    this.logStart();
    this.compile();
    this.runTests();
    this.deploy();
  }

  logStart() {
    console.log("Starting Build...");
  }

  abstract compile(): void;

  runTests() {
    console.log("Running Tests...");
  }

  abstract deploy(): void;
}

class AndroidBuild extends BuildPipeline {
  compile() {
    console.log("Compiling to Java...");
  }

  deploy() {
    console.log("Deploying to Play Store");
  }
}

class iOSBuild extends BuildPipeline {
  compile(): void {
    console.log("Compiling to Swift...");
  }

  deploy() {
    console.log("Deploying to App Store");
  }
}
