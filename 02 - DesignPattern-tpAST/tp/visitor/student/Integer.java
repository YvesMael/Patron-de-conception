package tp.visitor.student;

public class Integer extends Expression {
	private int value;
	
	public Integer(int v){
		this.value =v;
	}

	public int getValue() {
		return value;
	}

	public void setValue(int value) {
		this.value = value;
	}

}
