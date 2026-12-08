package tp.visitor.student;

import java.util.*;

public class Test {
	public static void main(String[] argv){
		Statement p = new Assignment(
				new VariableRef("y"),
				new BinExpression( new VariableRef("x"), "*", new Integer(4)));
		
		ArrayList<Statement> list = new ArrayList<Statement>();
		list.add(p);
		
		ProgramNode s = new Block(list);
	
	}
}
