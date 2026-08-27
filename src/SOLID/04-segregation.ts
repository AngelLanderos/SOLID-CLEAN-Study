interface Bird {
  eat(): void;
}

interface RunningBird {
  run(): void;
}

interface FlyingBird {
  fly(): void;
}

interface SwimmingBird {
  swim(): void;
}

class Tucan implements Bird, FlyingBird {
  public fly(): void {}
  public eat(): void {}
}

class Hummindbird implements Bird, FlyingBird {
  public fly(): void {}
  public eat(): void {}
}

class Ostrich implements Bird, RunningBird {
  public eat(): void {}
  public run(): void {}
}

class Penguin implements Bird, SwimmingBird {
  public eat(): void {}
  public swim(): void {}
}
