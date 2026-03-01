export {};

class Query {
  public table: string = "";
  public columns: string[] = [];
  public where: string = "";
}

class QueryBuilder {
  private query: Query;
  constructor() {
    this.query = new Query();
  }
  from(table: string): QueryBuilder {
    this.query.table = table;
    return this;
  }
  select(column: string): QueryBuilder {
    this.query.columns.push(column);
    return this;
  }
  where(condition: string): QueryBuilder {
    this.query.where = condition;
    return this;
  }

  build(): string {
    return `"SELECT ${this.query.columns.join(", ")} FROM ${this.query.table} WHERE ${this.query.where}"`;
  }
}

const qb = new QueryBuilder();
const sql = qb
  .from("Users")
  .select("name")
  .select("email")
  .where("age > 18")
  .build();

console.log(sql);
